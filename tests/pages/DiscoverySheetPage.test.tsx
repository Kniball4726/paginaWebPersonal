import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { DiscoverySheetPage } from '../../src/pages/DiscoverySheetPage';

describe('pages/DiscoverySheetPage', () => {
  it('permite completar datos del cliente, agregar RF, imprimir y copiar el acta en Markdown', async () => {
    const onBackHome = vi.fn();
    const onPrint = vi.fn();
    const writeText = vi.fn().mockResolvedValue(undefined);

    render(
      <DiscoverySheetPage
        initialTheme="dark"
        onBackHome={onBackHome}
        onPrint={onPrint}
        clipboard={{ writeText }}
      />,
    );

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /acta de requerimientos iniciales y aceptación de prototipo/i,
      }),
    ).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/nombre completo/i), {
      target: { value: 'Carlos Méndez' },
    });
    fireEvent.change(screen.getByLabelText(/empresa u organización/i), {
      target: { value: 'Norte Industrial' },
    });
    fireEvent.change(screen.getByLabelText(/descripción de rf-01/i), {
      target: { value: 'Emitir remitos en PDF y actualizar inventario' },
    });

    fireEvent.click(screen.getByRole('button', { name: /\+ agregar requerimiento funcional/i }));
    expect(screen.getByLabelText(/descripción de rf-04/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /eliminar rf-04/i }));
    expect(screen.queryByLabelText(/descripción de rf-04/i)).not.toBeInTheDocument();

    expect(screen.getByLabelText(/área de firma manuscrita para conformidad del cliente/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/área de firma manuscrita para responsable técnico/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /imprimir \/ guardar pdf/i }));
    expect(onPrint).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /copiar acta en markdown/i }));
    expect(await screen.findByRole('status')).toHaveTextContent(/acta copiada en formato markdown/i);
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Carlos Méndez'));
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('Norte Industrial'));
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining('Emitir remitos en PDF y actualizar inventario'),
    );

    fireEvent.click(screen.getByRole('button', { name: /limpiar acta/i }));
    expect(screen.getByLabelText(/nombre completo/i)).toHaveValue('');

    fireEvent.click(screen.getByRole('button', { name: /volver al sitio/i }));
    expect(onBackHome).toHaveBeenCalledTimes(1);
  });
});
