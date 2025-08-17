import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Console, error } from 'console';
import { response } from 'express';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent {
  loginForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required])
  });

  constructor(private http: HttpClient) {}
  
  onSubmit() {
    if (this.loginForm.valid) {
      const data = this.loginForm.value;
      this.http.post('https://localhost:7274/api/Auth/login',data).subscribe({
        next: (response)=>{
          console.log("Login Api response",response);
        },
        error : (err) =>{
          console.log("Login Api Error",err);
        }
      })
    }
  }
}
