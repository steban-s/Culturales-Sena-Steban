import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


interface Taller {
  id: number;
  nombre: string;
  cupos: number;
  categoria: string;
}
@Component({
  imports: [FormsModule],
  selector: 'app-talleres',
  styleUrl: './talleres.css',
  templateUrl: './talleres.html',
})
export class Talleres {
  nombre = '';
  cupos: number | null = null;
  categoria = '';
  error = '';
  talleres: Taller[] = [];
  siguienteId = 1;
  total = 0;
  altas = 0;
  reducidas = 0;

  registrar() {
    if (!this.nombre.trim()) {
      this.error = 'El nombre del taller es obligatorio.';
      return;
    }
    if (this.cupos === null || !Number.isInteger(this.cupos) || this.cupos <= 0) {
      this.error = 'Los cupos deben ser un número entero mayor que 0.';
      return;
    }
    if (!this.categoria) {
      this.error = 'Debe seleccionar una categoría.';
      return;
    }

    this.talleres.push({
      id: this.siguienteId++,
      nombre: this.nombre,
      cupos: this.cupos,
      categoria: this.categoria
    });

    this.total = this.talleres.length;
    this.altas = this.talleres.filter(t => t.cupos >= 25).length;
    this.reducidas = this.talleres.filter(t => t.cupos < 25).length;

    this.nombre = '';
    this.cupos = null;
    this.categoria = '';
    this.error = '';
  }

  eliminar(id: number) {
    this.talleres = this.talleres.filter(t => t.id !== id);

    this.total = this.talleres.length;
    this.altas = this.talleres.filter(t => t.cupos >= 25).length;
    this.reducidas = this.talleres.filter(t => t.cupos < 25).length;
  }
}

