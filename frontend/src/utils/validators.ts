
import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';

export function futureDateValidator(minDaysInFuture: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null; 
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const minDate = new Date(today);
    minDate.setDate(minDate.getDate() + minDaysInFuture);

    const selectedDate = new Date(control.value);
     // Adjust for timezone offset to compare dates correctly
    selectedDate.setMinutes(selectedDate.getMinutes() + selectedDate.getTimezoneOffset());
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < minDate) {
      return { futureDate: { requiredDate: minDate.toLocaleDateString('pt-BR'), actualDate: selectedDate.toLocaleDateString('pt-BR') } };
    }

    return null;
  };
}

export function minSelectedCheckboxes(min = 1) {
  const validator: ValidatorFn = (formArray: AbstractControl) => {
    if (!(formArray instanceof FormArray)) {
        return null;
    }
    const totalSelected = formArray.controls
      .map(control => control.value)
      .reduce((prev, next) => next ? prev + 1 : prev, 0);
    return totalSelected >= min ? null : { minSelected: true };
  };
  return validator;
}

export function changeRequestDateValidator(previousRequests: any[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const selectedDate = new Date(control.value);
    selectedDate.setMinutes(selectedDate.getMinutes() + selectedDate.getTimezoneOffset());
    selectedDate.setHours(0, 0, 0, 0);

    // Não pode ser um dia anterior ao dia atual
    if (selectedDate < today) {
      return { pastDate: { message: 'A data não pode ser anterior ao dia atual' } };
    }

    // Se já existiu uma troca aprovada, então a data só pode ser alterada após 14 dias
    const approvedRequests = previousRequests.filter(r => r.status === 'APROVADO');
    if (approvedRequests.length > 0) {
      // Pegar a última solicitação aprovada
      const lastApproved = approvedRequests.sort((a, b) => 
        new Date(b.dataSolicitada).getTime() - new Date(a.dataSolicitada).getTime()
      )[0];
      
      const lastApprovedDate = new Date(lastApproved.dataSolicitada);
      lastApprovedDate.setHours(0, 0, 0, 0);
      
      const minDate = new Date(lastApprovedDate);
      minDate.setDate(minDate.getDate() + 14);
      
      if (selectedDate < minDate) {
        return { 
          minDaysAfterLastChange: { 
            message: 'A data deve ser pelo menos 14 dias após a última troca aprovada',
            lastChangeDate: lastApprovedDate.toLocaleDateString('pt-BR'),
            minDate: minDate.toLocaleDateString('pt-BR')
          } 
        };
      }
    }

    return null;
  };
}