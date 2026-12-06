import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { freelancerProfile } from '../../src/data/profile';
import type { FreelancerProfile } from '../../src/domain/profile';
import { HomePage } from '../../src/pages/HomePage';
import { THEME_STORAGE_KEY } from '../../src/services/themeStorage';

describe('pages/HomePage', () => {
  it('renderiza landmarks semánticos, un único h1, propuesta de valor y panel de telemetría', () => {
    render(<HomePage initialTheme="dark" />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();

    const backdrop = screen.getByTestId('futuristic-backdrop');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveAttribute('aria-hidden', 'true');

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent(freelancerProfile.headline);

    expect(screen.getByText('Disponible para nuevos proyectos')).toBeInTheDocument();
    expect(screen.getByText(freelancerProfile.subheadline)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /escribir sobre un proyecto/i })).toHaveAttribute(
      'href',
      freelancerProfile.primaryCta.href,
    );

    const aside = screen.getByRole('complementary', { name: /resumen profesional/i });
    expect(within(aside).getByText('Hora local en Argentina')).toBeInTheDocument();
    expect(within(aside).getByText('GMT-3')).toBeInTheDocument();
    expect(within(aside).getByText('Óptica oscura')).toBeInTheDocument();
    expect(within(aside).getByText('Argentina (GMT-3)')).toBeInTheDocument();
    expect(within(aside).getByText('En menos de 24 horas hábiles')).toBeInTheDocument();

    const directEmailLink = within(aside).getByRole('link', {
      name: /enviar correo a glrd4726ml@gmail\.com/i,
    });
    expect(directEmailLink).toHaveAttribute('href', 'mailto:glrd4726ml@gmail.com');

    expect(
      screen.queryByRole('heading', { level: 2, name: /cómo trabajo/i }),
    ).not.toBeInTheDocument();
  });

  it('permite alternar entre modo oscuro y modo claro actualizando data-theme y persistencia', async () => {
    const user = userEvent.setup();
    const store = new Map<string, string>();
    const themeStorage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };

    render(<HomePage initialTheme="dark" themeStorage={themeStorage} />);

    expect(document.documentElement.dataset.theme).toBe('dark');
    const toggleButton = screen.getByRole('button', { name: /cambiar a modo claro/i });
    expect(toggleButton).toHaveAttribute('aria-pressed', 'true');

    await user.click(toggleButton);

    expect(document.documentElement.dataset.theme).toBe('light');
    expect(store.get(THEME_STORAGE_KEY)).toBe('light');
    expect(screen.getByRole('button', { name: /cambiar a modo oscuro/i })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
    expect(screen.getByText('Óptica clara')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /cambiar a modo oscuro/i }));

    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(store.get(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('refleja correctamente otros estados de disponibilidad configurados en el perfil', () => {
    const limitedProfile: FreelancerProfile = {
      ...freelancerProfile,
      availability: 'limited',
    };

    render(<HomePage profile={limitedProfile} initialTheme="dark" />);
    expect(screen.getByText('Agenda limitada para este mes')).toBeInTheDocument();
  });

  it('copia el correo al portapapeles, anuncia confirmación en aria-live y restablece el estado', async () => {
    vi.useFakeTimers();
    try {
      const writeText = vi.fn().mockResolvedValue(undefined);
      render(<HomePage clipboard={{ writeText }} initialTheme="dark" />);

      const copyButton = screen.getByRole('button', { name: /copiar correo/i });
      await act(async () => {
        fireEvent.click(copyButton);
        await Promise.resolve();
      });

      expect(writeText).toHaveBeenCalledWith('glrd4726ml@gmail.com');
      expect(screen.getByRole('button', { name: /correo copiado/i })).toBeInTheDocument();
      expect(screen.getByRole('status')).toHaveTextContent(
        'Correo copiado: glrd4726ml@gmail.com',
      );

      act(() => {
        vi.advanceTimersByTime(3100);
      });

      expect(screen.getByRole('button', { name: /copiar correo/i })).toBeInTheDocument();
      expect(screen.getByRole('status')).toHaveTextContent('');
    } finally {
      vi.useRealTimers();
    }
  });

  it('muestra feedback útil si el portapapeles falla sin lanzar excepciones', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockRejectedValue(new Error('Blocked'));

    render(<HomePage clipboard={{ writeText }} initialTheme="dark" />);

    await user.click(screen.getByRole('button', { name: /copiar correo/i }));

    expect(screen.getByRole('status')).toHaveTextContent(
      /no se pudo copiar automáticamente\. escríbeme a glrd4726ml@gmail\.com/i,
    );
  });

  it('aplica rel="noopener noreferrer" en enlaces externos del pie de página', () => {
    render(<HomePage initialTheme="dark" />);

    const footer = screen.getByRole('contentinfo');
    const githubLink = within(footer).getByRole('link', { name: 'GitHub' });

    expect(githubLink).toHaveAttribute('href', 'https://github.com/Kniball4726');
    expect(githubLink).toHaveAttribute('target', '_blank');
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

    const discoveryLink = within(footer).getByRole('link', { name: /acta presencial/i });
    expect(discoveryLink).toHaveAttribute('href', '?vista=levantamiento');
  });

  it('muestra la sección de servicios con web, escritorio, software a medida y stack a elección', () => {
    render(<HomePage initialTheme="dark" />);

    const nav = screen.getByRole('navigation', { name: /navegación principal/i });
    expect(within(nav).getByRole('link', { name: 'Servicios' })).toHaveAttribute(
      'href',
      '#servicios',
    );

    const servicesHeading = screen.getByRole('heading', {
      level: 2,
      name: /qué puedo desarrollar para tu proyecto/i,
    });
    expect(servicesHeading).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: 'Aplicaciones web' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Aplicaciones de escritorio' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Software a medida' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'En el stack que prefieras' }),
    ).toBeInTheDocument();

    expect(screen.getByTestId('service-icon-web')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('service-icon-desktop')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('service-icon-custom')).toHaveAttribute('aria-hidden', 'true');

    const desktopInquiry = screen.getByRole('link', {
      name: /consultar sobre aplicaciones de escritorio/i,
    });
    expect(desktopInquiry).toHaveAttribute('href', '#contacto');

    fireEvent.click(desktopInquiry);
    expect(screen.getByRole('radio', { name: /aplicaciones de escritorio/i })).toBeChecked();

    const servicesSection = servicesHeading.closest('section');
    expect(servicesSection).not.toBeNull();
    if (servicesSection) {
      expect(within(servicesSection).getByText('Web y frontend')).toBeInTheDocument();
      expect(within(servicesSection).getByText('TypeScript')).toBeInTheDocument();
      expect(within(servicesSection).getByText('Tauri')).toBeInTheDocument();
    }

    const stackInquiry = screen.getByRole('link', {
      name: /consultar sobre en el stack que prefieras/i,
    });
    expect(stackInquiry).toHaveAttribute('href', '#contacto');
    fireEvent.click(stackInquiry);
    expect(screen.getByRole('radio', { name: /en el stack que prefieras/i })).toBeChecked();

    expect(within(nav).getByRole('link', { name: 'Proyectos' })).toHaveAttribute(
      'href',
      '#proyectos',
    );
    expect(within(nav).getByRole('link', { name: 'Proceso' })).toHaveAttribute('href', '#proceso');
    expect(within(nav).getByRole('link', { name: 'Contacto' })).toHaveAttribute('href', '#contacto');
    expect(
      screen.getByRole('heading', { level: 2, name: /trabajo destacado y repositorio personal/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId('project-schematic-optical-web')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.getByTestId('project-schematic-system-architecture')).toHaveAttribute(
      'aria-hidden',
      'true',
    );
    expect(screen.getByTestId('project-schematic-desktop-tool')).toHaveAttribute(
      'aria-hidden',
      'true',
    );

    const siteRepoLink = screen.getByRole('link', {
      name: /ver código de sitio personal y sistema de diseño óptico en github/i,
    });
    expect(siteRepoLink).toHaveAttribute(
      'href',
      'https://github.com/Kniball4726/paginaWebPersonal',
    );
    expect(siteRepoLink).toHaveAttribute('rel', 'noopener noreferrer');

    const apiRepoLink = screen.getByRole('link', {
      name: /ver código de depopasteurapi/i,
    });
    expect(apiRepoLink).toHaveAttribute('href', 'https://github.com/Kniball4726/DepoPasteurAPI');
    expect(apiRepoLink).toHaveAttribute('rel', 'noopener noreferrer');

    const desktopRepoLink = screen.getByRole('link', {
      name: /ver código de stockagent/i,
    });
    expect(desktopRepoLink).toHaveAttribute('href', 'https://github.com/Kniball4726/Agentes');
    expect(desktopRepoLink).toHaveAttribute('rel', 'noopener noreferrer');

    const similarApiLink = screen.getByRole('link', {
      name: /consultar un proyecto similar a depopasteurapi/i,
    });
    expect(similarApiLink).toHaveAttribute('href', '#contacto');
    fireEvent.click(similarApiLink);
    expect(screen.getByRole('radio', { name: /software a medida/i })).toBeChecked();

    const similarDesktopLink = screen.getByRole('link', {
      name: /consultar un proyecto similar a stockagent/i,
    });
    fireEvent.click(similarDesktopLink);
    expect(screen.getByRole('radio', { name: /aplicaciones de escritorio/i })).toBeChecked();

    const detailToggles = screen.getAllByText(/ver arquitectura y detalles/i);
    expect(detailToggles).toHaveLength(3);
    const firstDetails = detailToggles[0]?.closest('details');
    expect(firstDetails).not.toBeNull();
    expect(firstDetails).not.toHaveAttribute('open');

    if (detailToggles[0]) {
      fireEvent.click(detailToggles[0]);
      expect(firstDetails).toHaveAttribute('open');
    }

    expect(
      screen.getByRole('heading', { level: 3, name: /más repositorios en construcción/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: /qué ocurre después de escribirme/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('02')).toBeInTheDocument();
    expect(screen.getByText('03')).toBeInTheDocument();
  });

  it('abre el menú móvil accesible y lo cierra con clic en enlace o tecla Escape', () => {
    render(<HomePage initialTheme="dark" />);

    const menuButton = screen.getByLabelText(/abrir menú de navegación/i);
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByLabelText(/navegación móvil/i)).not.toBeInTheDocument();

    fireEvent.click(menuButton);

    const closeButton = screen.getByLabelText(/cerrar menú de navegación/i);
    expect(closeButton).toHaveAttribute('aria-expanded', 'true');
    const mobileNav = screen.getByLabelText(/navegación móvil/i);
    expect(within(mobileNav).getByText('Servicios')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByLabelText(/navegación móvil/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/abrir menú de navegación/i));
    const reopenedNav = screen.getByLabelText(/navegación móvil/i);
    fireEvent.click(within(reopenedNav).getByText('Servicios'));
    expect(screen.queryByLabelText(/navegación móvil/i)).not.toBeInTheDocument();
  });
});
