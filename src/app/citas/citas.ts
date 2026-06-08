import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './citas.html',
  styleUrl: './citas.css'
})
export class Citas implements OnInit {

  citas: any[] = [];

  nuevoPaciente = '';
  nuevaFecha = '';
  nuevoMedico = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarCitas();
  }

  cargarCitas() {
    this.http.get<any[]>('http://127.0.0.1:8000/api/citas/')
      .subscribe(data => {
        this.citas = data;
      });
  }

  agregarCita() {
    const nuevaCita = {
      paciente: this.nuevoPaciente,
      fecha: this.nuevaFecha,
      medico: this.nuevoMedico
    };

    this.http.post('http://127.0.0.1:8000/api/citas/', nuevaCita)
      .subscribe(() => {
        this.cargarCitas();

        this.nuevoPaciente = '';
        this.nuevaFecha = '';
        this.nuevoMedico = '';
      });
  }

  eliminarCita(id: number) {
    this.http.delete(`http://127.0.0.1:8000/api/citas/${id}/`)
      .subscribe(() => {
        this.cargarCitas();
      });
  }

  get totalCitas(): number {
    return this.citas.length;
  }
}