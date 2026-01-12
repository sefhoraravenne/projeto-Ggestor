
import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  success(title: string, text: string) {
    Swal.fire({
      icon: 'success',
      title,
      text,
      background: '#151819',
      color: '#ACC1CC',
      confirmButtonColor: '#ED145B'
    });
  }

  error(title: string, text: string) {
    Swal.fire({
      icon: 'error',
      title,
      text,
      background: '#151819',
      color: '#ACC1CC',
      confirmButtonColor: '#ED145B'
    });
  }

  confirm(
    title: string,
    text: string,
    confirmButtonText: string = 'Sim, deletar!'
  ): Promise<boolean> {
    return Swal.fire({
      title,
      text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ED145B',
      cancelButtonColor: '#4A5568',
      confirmButtonText,
      cancelButtonText: 'Cancelar',
      background: '#151819',
      color: '#ACC1CC'
    }).then((result) => result.isConfirmed);
  }

  async prompt(title: string, inputLabel: string): Promise<string | null> {
    const { value } = await Swal.fire({
        title,
        input: 'textarea',
        inputLabel,
        inputPlaceholder: 'Digite o motivo aqui...',
        inputAttributes: {
          'aria-label': 'Digite o motivo aqui'
        },
        showCancelButton: true,
        confirmButtonText: 'Confirmar',
        cancelButtonText: 'Cancelar',
        background: '#151819',
        color: '#ACC1CC',
        confirmButtonColor: '#ED145B',
        cancelButtonColor: '#4A5568',
        inputValidator: (value) => {
            if (!value) {
              return 'Você precisa escrever um motivo!'
            }
            return null;
        }
      })
    return value || null;
  }
}
