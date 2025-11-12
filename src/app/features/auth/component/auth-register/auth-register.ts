import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth-service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
export interface RegisterCustomer{
  name:string;
  mobileNo:string;
  email:string;
  city:string;
  address:string;
  password:string;
}
export interface ApiResponse{
  message:string;
  result:boolean;
  data:RegisterCustomer;
}
@Component({
  selector: 'app-auth-register',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './auth-register.html',
  styleUrl: './auth-register.css',
})
export class AuthRegister {
  registerForm!:FormGroup;

  loginMessage!:string;
  isAuthenticated:boolean=false;
  constructor(private fb:FormBuilder,private authService:AuthService,private route:Router){
    this.registerForm=fb.nonNullable.group({
      name:['',Validators.required]
      ,mobileNo:['',[Validators.required,digit10Validators()]]
      ,email:['',[Validators.required,Validators.email]]
      ,city:['',Validators.required]
      ,address:['',Validators.required]
      ,password:['',[Validators.required,digit10Validators()]]

    })
  }
  get f(){
    return this.registerForm.controls
  }
  onRegister(){
    if(this.registerForm.invalid){
      this.registerForm.markAllAsTouched();return;
    }

    let formData=this.registerForm.getRawValue() as RegisterCustomer;
    this.sendToService(formData);

  }
  sendToService(formData:RegisterCustomer){

    this.authService.registerCustomer(formData)
    .subscribe({
      next:(response:ApiResponse)=>{
        if(response.result){
          this.isAuthenticated=true;
          localStorage.setItem('user',JSON.stringify(response.data));
          setTimeout(()=>{
            this.route.navigate(['/flights'])
          },1500)
        }
          this.loginMessage=response.message;
          

      },error:(error:any)=>{
        console.log(error);
      }
    })
  }

}
export function digit10Validators():ValidatorFn{
  return (controls:AbstractControl):ValidationErrors | null =>{
    let value=controls.value;
    if(!value)return null;

    let length=value.length;
    if(length<10){
      return {
        lessThan10:true
      }
    }return null;
  }
}

// {
//   "name": "string",
//   "mobileNo": "string",
//   "email": "string",
//   "city": "string",
//   "address": "string",
//   "password": "string"
// }
