import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Vamos a comparar 2 campos que están en un mismo FormGroup

export function passwordMatchValidator(passwordField: string, confirmPasswordField: string): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const passwordControl = group.get(passwordField);
    const confirmPasswordControl = group.get(confirmPasswordField);

    if (!passwordControl || !confirmPasswordControl) return null;

    const pass = passwordControl.value;
    const rePass = confirmPasswordControl.value;

    if (pass === '' || rePass === '') {
      limpiarErrorPasswordMismatch(group, confirmPasswordControl);
      return null;
    }

    if (pass !== rePass) {
      // Control de errores y grupo de errores

      const ctrlErrors = confirmPasswordControl.errors || {};
      ctrlErrors['passwordMismatch'] = true;
      confirmPasswordControl.setErrors(ctrlErrors);

      const groupErrors = group.errors || {};
      groupErrors['passwordMismatch'] = true;
      group.setErrors(groupErrors);
      return { passwordMismatch: true };
    }


    limpiarErrorPasswordMismatch(group, confirmPasswordControl);
    return null;
  };
}

function limpiarErrorPasswordMismatch(group: AbstractControl, confirmPasswordControl: AbstractControl) {

  if (confirmPasswordControl.errors?.['passwordMismatch']) {
    const { passwordMismatch, ...rest } = confirmPasswordControl.errors;
    confirmPasswordControl.setErrors(Object.keys(rest).length ? rest : null);
  }

  if (group.errors?.['passwordMismatch']) {
    const { passwordMismatch, ...restGroup } = group.errors as any;
    group.setErrors(Object.keys(restGroup).length ? restGroup : null);
  }
}
