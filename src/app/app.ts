import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { FormsModule } from '@angular/forms';
import { TestService } from './test-service';
import { CommonModule } from '@angular/common';
import { Test } from './components/test/test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,FormsModule,CommonModule,Test],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('First-Angular-App');
   fruits=["Apple","Banana","Mango"]
  name="harsh"
  data="this"
  users= signal<any>([])
  count=0
  constructor(private service:TestService){

  }
  ngOnInit(){
    this.service.getUsers().subscribe((data)=>{
      console.log(data);
      this.users.set(data)
    })
  }
  increase(){
    this.count= this.count+1
  }
  decrease(){
    this.count = this.count-1
  }
  handleName(event:any){
        this.name=event.target.value
  }

  
}
