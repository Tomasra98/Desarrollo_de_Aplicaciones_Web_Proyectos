import { Component, inject } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { Auth } from "../../../shared/services/auth";
import { User } from "../../../shared/interfaces/user";
import Swal from 'sweetalert2'
import { passwordMatchValidator } from "../../../shared/validators/validators";

@Component({
    selector: 'app-sign-up',
    imports: [RouterLink, ReactiveFormsModule],
    templateUrl: './sign-up.html',
    styleUrl: './sign-up.css'
})
export class SignUp {

    title = 'Registro de usuario';

    fb = inject(FormBuilder);

    router = inject(Router);

    authService = inject(Auth);

    signUpForm = this.fb.group({
        username: ['', [Validators.required]],
        email: ['', [Validators.required]],
        password: ['', [Validators.required, Validators.minLength(4)]],
        rePassword: ['', [Validators.required, Validators.minLength(4)]]
    }, { validators: [passwordMatchValidator('password', 'rePassword')] })


    onSignUp() {
        // Dispara validaciones
        this.signUpForm.markAllAsTouched();
        this.signUpForm.updateValueAndValidity();

        if (this.signUpForm.hasError('passwordMismatch')) {
            Swal.fire({
                title: 'Recórcholis!',
                text: 'No coinciden las contraseñas',
                icon: 'error'
            });
            return;
        }

        if (!this.signUpForm.valid) {
            Swal.fire({
                title: "Recórcholis!",
                text: "El formulario no es valido",
                icon: "error"
            });
            return;
        }

        let user = this.signUpForm.value as User;

        let response = this.authService.onSignUp(user);

        if (!response.success) {
            Swal.fire({
                title: "Recórcholis!",
                text: response.message,
                icon: "error"
            });
            return;
        }
        this.router.navigate([response.redirectTo]);
    }

}