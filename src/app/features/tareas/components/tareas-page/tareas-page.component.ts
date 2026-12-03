import { Component, inject, OnInit } from '@angular/core';
import { TareasService } from '../../../../core/services/tareas.service';
import { Tarea } from '../../../../core/models/tarea';
import { TareaItemComponent } from '../tarea-item/tarea-item.component';
import { NuevaTareaComponent } from '../nueva-tarea/nueva-tarea.component';

@Component({
  imports: [TareaItemComponent, NuevaTareaComponent],
  selector: 'app-tareas-page',
  styleUrl: './tareas-page.component.scss',
  templateUrl: './tareas-page.component.html',
})
export class TareasPageComponent implements OnInit {

  private tareasService = inject(TareasService);
  tareas: Tarea[] = [];

  ngOnInit() {

    this.tareasService.tareas.subscribe(valor => {
      console.log('Tareas recibidas:', valor);
      this.tareas = valor;
    });

  }

  eliminarTarea(id: number) {
    console.log('ID recibido:', id);
    this.tareasService.eliminar(id);
  }
}
