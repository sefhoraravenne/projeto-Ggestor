import { Injectable, inject } from '@angular/core';
import Swal from 'sweetalert2';
import { environment } from '../environments/environment';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  private userService = inject(UserService);
  openUserForm(user?: any): Promise<any> {
    const isEdit = !!user;
    const title = isEdit ? 'Editar Usuário' : 'Novo Usuário';
    
    return Swal.fire({
      title,
      html: this.getUserFormHTML(user),
      width: '600px',
      showCancelButton: true,
      confirmButtonText: 'Salvar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ED145B',
      cancelButtonColor: '#4A5568',
      background: '#151819',
      color: '#ACC1CC',
      didOpen: () => {
        this.setupUserForm(user);
      },
      preConfirm: () => {
        return this.getUserFormData(isEdit);
      },
      allowOutsideClick: false,
      allowEscapeKey: true
    });
  }

  openProjectForm(project?: any): Promise<any> {
    const isEdit = !!project;
    const title = isEdit ? 'Editar Projeto' : 'Novo Projeto';
    
    return Swal.fire({
      title,
      html: this.getProjectFormHTML(project),
      width: '700px',
      showCancelButton: true,
      confirmButtonText: 'Salvar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ED145B',
      cancelButtonColor: '#4A5568',
      background: '#151819',
      color: '#ACC1CC',
      didOpen: () => {
        this.setupProjectForm(project);
      },
      preConfirm: () => {
        return this.getProjectFormData();
      }
    });
  }

  private getUserFormHTML(user?: any): string {
    const roles = ['DIRETOR', 'GERENTE_DELIVERY', 'SCRUM_MASTER'];
    const roleOptions = roles.map(r => 
      `<option value="${r}" ${user?.cargo === r ? 'selected' : ''}>${r.replace('_', ' ')}</option>`
    ).join('');

    return `
      <form id="userForm" class="text-left space-y-4">
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Nome Completo</label>
          <input type="text" id="userNome" value="${user?.nome || ''}" required
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
        </div>
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Cargo</label>
          <select id="userCargo" required
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
            ${roleOptions}
          </select>
        </div>
        <div id="userEmailContainer">
          <label class="block mb-2 text-sm font-medium text-gray-300">Email</label>
          <input type="email" id="userEmail" value="${user?.email || ''}"
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
        </div>
        <div id="userSenhaContainer">
          <label class="block mb-2 text-sm font-medium text-gray-300">
            Senha ${user ? '(Deixe em branco para não alterar)' : ''}
          </label>
          <input type="password" id="userSenha"
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
        </div>
      </form>
    `;
  }

  private getProjectFormHTML(project?: any): string {
    return `
      <form id="projectForm" class="text-left space-y-4">
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Título do Projeto</label>
          <input type="text" id="projectTitulo" value="${project?.titulo || ''}" required
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
        </div>
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Detalhes</label>
          <textarea id="projectDetalhes" rows="4" required
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">${project?.detalhes || ''}</textarea>
        </div>
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Gerente de Delivery</label>
          <select id="projectGerente" required
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
            <option value="">Selecione um gerente</option>
          </select>
        </div>
        <div>
          <label class="block mb-2 text-sm font-medium text-gray-300">Scrum Master (Opcional)</label>
          <select id="projectScrumMaster"
            class="w-full p-2.5 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:ring-pink-500 focus:border-pink-500">
            <option value="">Nenhum</option>
          </select>
        </div>
      </form>
    `;
  }

  private setupUserForm(user?: any): void {
    const cargoSelect = document.getElementById('userCargo') as HTMLSelectElement;
    const emailContainer = document.getElementById('userEmailContainer');
    const senhaContainer = document.getElementById('userSenhaContainer');
    const emailInput = document.getElementById('userEmail') as HTMLInputElement;
    const senhaInput = document.getElementById('userSenha') as HTMLInputElement;

    if (!cargoSelect || !emailContainer || !senhaContainer) return;

    const toggleFields = () => {
      const cargo = cargoSelect.value;
      if (cargo === 'SCRUM_MASTER') {
        emailContainer.style.display = 'none';
        senhaContainer.style.display = 'none';
        if (emailInput) emailInput.required = false;
        if (senhaInput) senhaInput.required = false;
      } else {
        emailContainer.style.display = 'block';
        senhaContainer.style.display = 'block';
        if (emailInput) emailInput.required = true;
        if (senhaInput) {
          senhaInput.required = !user; // Senha obrigatória apenas na criação
        }
      }
    };

    cargoSelect.addEventListener('change', toggleFields);
    toggleFields();
  }

  private async setupProjectForm(project?: any): Promise<void> {
    try {
      console.log('📥 Carregando usuários para o formulário de projeto');
      
      // Usar UserService ao invés de fetch direto
      this.userService.getUsers().subscribe({
        next: (users) => {
          console.log('✅ Usuários carregados:', users.length);
          
          const gerentes = users.filter((u: any) => u.cargo === 'GERENTE_DELIVERY');
          const scrumMasters = users.filter((u: any) => u.cargo === 'SCRUM_MASTER');

          console.log('👥 Gerentes encontrados:', gerentes.length);
          console.log('👥 Scrum Masters encontrados:', scrumMasters.length);

          const gerenteSelect = document.getElementById('projectGerente') as HTMLSelectElement;
          const scrumSelect = document.getElementById('projectScrumMaster') as HTMLSelectElement;

          if (!gerenteSelect || !scrumSelect) {
            console.error('❌ Elementos do formulário não encontrados');
            return;
          }

          // Limpar selects antes de preencher
          gerenteSelect.innerHTML = '<option value="">Selecione um gerente</option>';
          scrumSelect.innerHTML = '<option value="">Nenhum</option>';

          gerentes.forEach((g: any) => {
            const option = document.createElement('option');
            option.value = g.id;
            option.textContent = g.nome;
            if (project?.gerenteDeliveryId === g.id || project?.gerenteDeliveryIds?.[0] === g.id) {
              option.selected = true;
            }
            gerenteSelect.appendChild(option);
          });

          scrumMasters.forEach((s: any) => {
            const option = document.createElement('option');
            option.value = s.id;
            option.textContent = s.nome;
            if (project?.scrumMasterId === s.id) {
              option.selected = true;
            }
            scrumSelect.appendChild(option);
          });

          console.log('✅ Formulário de projeto configurado');
        },
        error: (error) => {
          console.error('❌ Erro ao carregar usuários:', error);
          Swal.showValidationMessage('Erro ao carregar lista de usuários. Tente novamente.');
        }
      });
    } catch (error) {
      console.error('❌ Erro ao carregar usuários:', error);
      Swal.showValidationMessage('Erro ao carregar lista de usuários. Tente novamente.');
    }
  }

  private getUserFormData(isEdit: boolean = false): any {
    const nome = (document.getElementById('userNome') as HTMLInputElement)?.value;
    const cargo = (document.getElementById('userCargo') as HTMLSelectElement)?.value;
    const emailInput = document.getElementById('userEmail') as HTMLInputElement;
    const senhaInput = document.getElementById('userSenha') as HTMLInputElement;
    const email = emailInput?.value || '';
    const senha = senhaInput?.value || '';

    if (!nome || !cargo) {
      Swal.showValidationMessage('Nome e cargo são obrigatórios');
      return false;
    }

    if (cargo !== 'SCRUM_MASTER') {
      if (!email) {
        Swal.showValidationMessage('Email é obrigatório');
        return false;
      }
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Swal.showValidationMessage('Email inválido');
        return false;
      }
      // Senha obrigatória apenas na criação
      if (!senha && !isEdit) {
        Swal.showValidationMessage('Senha é obrigatória');
        return false;
      }
      // Validar tamanho mínimo da senha (6 caracteres)
      if (senha && senha.length < 6) {
        Swal.showValidationMessage('A senha deve ter pelo menos 6 caracteres');
        return false;
      }
    }

    const data: any = { nome, cargo };
    if (cargo !== 'SCRUM_MASTER') {
      data.email = email;
      if (senha) data.senha = senha;
    }

    return data;
  }

  private getProjectFormData(): any {
    const titulo = (document.getElementById('projectTitulo') as HTMLInputElement).value;
    const detalhes = (document.getElementById('projectDetalhes') as HTMLTextAreaElement).value;
    const gerenteDeliveryId = (document.getElementById('projectGerente') as HTMLSelectElement).value;
    const scrumMasterId = (document.getElementById('projectScrumMaster') as HTMLSelectElement).value;
    const motivoTroca = undefined; // Campo removido

    if (!titulo || !detalhes || !gerenteDeliveryId) {
      Swal.showValidationMessage('Título, detalhes e gerente são obrigatórios');
      return false;
    }

    return {
      titulo,
      detalhes,
      gerenteDeliveryId,
      scrumMasterId: scrumMasterId || undefined,
    };
  }
}

