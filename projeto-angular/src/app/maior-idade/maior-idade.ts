import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-maior-idade',
  imports: [FormsModule, CommonModule],
  templateUrl: './maior-idade.html',
  styleUrl: './maior-idade.css',
})
export class MaiorIdade {
  idade: number = 0;
  resultado: String = '';

  calcularMaiorIdade() {
    if(this.idade <= 0) {
      this.resultado = "Idade inválida";
    } else if (this.idade >=18) {
        this.resultado = "Você é de maior";
      } else {
        this.resultado = "Você é de menor";
      }
     }
    }
  


