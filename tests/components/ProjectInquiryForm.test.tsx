import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ProjectInquiryForm } from '../../src/components/contact/ProjectInquiryForm';

describe('components/ProjectInquiryForm', () => {
  it('valida en onBlur, muestra resumen de errores al enviar, enfoca el primero y limpia al corregir', async () => {
    const user = userEvent.setup();
    render(<ProjectInquiryForm recipientEmail="glrd4726ml@gmail.com" />);

    const nameInput = screen.getByLabelText(/nombre completo/i);
    const detailsInput = screen.getByLabelText(/cuéntame sobre el proyecto/i);
    await user.click(nameInput);
    await user.tab();
    expect(nameInput).toHaveAttribute('aria-invalid', 'true');

    await user.click(screen.getByRole('button', { name: /enviar consulta/i }));

    expect(detailsInput).toHaveFocus();
    expect(screen.getByText(/revisa los 3 campos marcados/i)).toBeInTheDocument();

    await user.type(nameInput, 'Martín Gómez');
    expect(nameInput).toHaveAttribute('aria-invalid', 'false');
  });

  it('permite seleccionar chips de tipo/etapa/plazo, valida stack condicional y completa envío local', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);

    render(
      <ProjectInquiryForm
        recipientEmail="glrd4726ml@gmail.com"
        clipboard={{ writeText }}
        deliverInquiry={vi.fn().mockResolvedValue({ status: 'prepared_local' })}
      />,
    );

    await user.click(screen.getByRole('radio', { name: /en el stack que prefieras/i }));
    await user.click(screen.getByRole('radio', { name: /mejorar o escalar existente/i }));
    await user.click(screen.getByRole('radio', { name: /este mes/i }));

    expect(screen.getByText(/prioridad alta para en el stack que prefieras/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/nombre completo/i), 'Sofía Morales');
    await user.type(screen.getByLabelText(/correo electrónico/i), 'sofia@empresa.com');
    await user.type(
      screen.getByLabelText(/cuéntame sobre el proyecto/i),
      'Necesitamos migrar un sistema interno de inventario y facturación.',
    );

    await user.click(screen.getByRole('button', { name: /enviar consulta/i }));
    expect(screen.getByLabelText(/stack o tecnologías preferidas/i)).toHaveAttribute(
      'aria-invalid',
      'true',
    );

    await user.type(screen.getByLabelText(/stack o tecnologías preferidas/i), 'C# / .NET + SQL');
    await user.click(screen.getByRole('button', { name: /enviar consulta/i }));

    expect(screen.getByRole('heading', { name: /consulta lista para enviar/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /abrir en correo/i })).toHaveAttribute(
      'href',
      expect.stringContaining('mailto:glrd4726ml@gmail.com?subject='),
    );

    await user.click(screen.getByRole('button', { name: /copiar resumen/i }));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('C# / .NET + SQL'));

    await user.click(screen.getByRole('button', { name: /enviar otra consulta/i }));
    expect(screen.getByRole('button', { name: /enviar consulta/i })).toBeInTheDocument();
  });

  it('muestra confirmación directa cuando el servicio remoto responde sent_remote', async () => {
    const user = userEvent.setup();
    const deliverInquiry = vi.fn().mockResolvedValue({ status: 'sent_remote' });

    render(
      <ProjectInquiryForm
        recipientEmail="glrd4726ml@gmail.com"
        deliverInquiry={deliverInquiry}
      />,
    );

    await user.type(screen.getByLabelText(/nombre completo/i), 'Elena Ruiz');
    await user.type(screen.getByLabelText(/correo electrónico/i), 'elena@producto.io');
    await user.type(
      screen.getByLabelText(/cuéntame sobre el proyecto/i),
      'Necesitamos una aplicación de escritorio para gestión logística.',
    );

    await user.click(screen.getByRole('button', { name: /enviar consulta/i }));

    expect(deliverInquiry).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole('heading', { name: /consulta enviada correctamente/i }),
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /abrir en correo/i })).not.toBeInTheDocument();
  });
});
