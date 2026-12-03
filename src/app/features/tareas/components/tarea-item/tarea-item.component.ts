import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarea } from '../../../../core/models/tarea';

@Component({
  imports: [],
  selector: 'app-tarea-item',
  styleUrl: './tarea-item.component.scss',
  templateUrl: './tarea-item.component.html',
})
export class TareaItemComponent {
  @Input({required: true}) tarea!: Tarea;
  @Output() evento = new EventEmitter<number>();

  alPulsarEliminar() {
    // emit envía la tarea al padre; el item no sabe qué hará el padre con él
    this.evento.emit(this.tarea.id);
  }
}
