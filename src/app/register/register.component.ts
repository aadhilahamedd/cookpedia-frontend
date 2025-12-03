import { Component } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [HeaderComponent,FooterComponent,ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  registerForm:FormGroup

  constructor(private fb:FormBuilder,private api:ApiService,private router:Router){

    this.registerForm=this.fb.group({
      name:['',[Validators.required,Validators.pattern('[a-zA-Z ]*')]],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.pattern('[a-zA-z0-9 ]*')]]

    })
  }

  addRegister(){
    if(this.registerForm.valid){
      const name=this.registerForm.value.name
      console.log(name);
      
      const email=this.registerForm.value.email
      console.log(email);
      
      const password=this.registerForm.value.password
      console.log(password);

      this.api.registerAPI({name,email,password}).subscribe((res:any)=>{
        alert(`welcome ${res.name}...please login to explore our site`)
        this.router.navigateByUrl('/login')
        this.registerForm.reset()
      })
    }
    else{
      alert("pealse enter   valid form")
    }
  }

}
