import { Component, inject, signal } from '@angular/core';
import { TareasService } from '../../../../core/services/tareas.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Tarea } from '../../../../core/models/tarea';
import { AsyncPipe } from '@angular/common';
import { TareaItemComponent } from '../tarea-item/tarea-item.component';

@Component({
  imports: [
    ReactiveFormsModule,
    AsyncPipe,
    TareaItemComponent
  ],
  selector: 'app-nueva-tarea',
  styleUrl: './nueva-tarea.component.scss',
  templateUrl: './nueva-tarea.component.html',
})
export class NuevaTareaComponent {
  private fb = inject(FormBuilder);
  tareasService = inject(TareasService);
  tareas = this.tareasService.tareas;
  confirmacion = signal('');

  form = this.fb.nonNullable.group({
    titulo: ['', [Validators.required]],
    descripcion: [''],
  });

  crear() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const datos = this.form.getRawValue();

    const nuevaTarea: Omit<Tarea, 'id'> = {
      titulo: datos.titulo,
      descripcion: datos.descripcion,
      terminada: false
    };

    this.tareasService.agregar(nuevaTarea);

    this.confirmacion.set(`Nueva tarea creada: ${datos.titulo}`);
    this.form.reset(); // vuelve a los valores iniciales
  }
}
