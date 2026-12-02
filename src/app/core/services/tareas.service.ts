import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';
import { Tarea } from '../models/tarea';

@Injectable({ providedIn: 'root' }) // una única instancia compartida por toda la app
export class TareasService {

    // Privado: solo este servicio puede emitir valores nuevos con next()
    private _tareas = new BehaviorSubject<Tarea[]>([]);

    // Público: los demás solo pueden suscribirse (asObservable oculta next())
    tareas = this._tareas.asObservable();

    //Agrega la tarea a la lista:
    agregar(tarea: Tarea) {
        const actual = this._tareas.value; // .value = lectura síncrona del valor guardado
        const existe = actual.some(t => t.id === tarea.id);

        // next() emite la lista nueva a todos los suscriptores (sin mutar la anterior)
        if (!existe) this._tareas.next([...actual, tarea]);
    }

    //Elimina la tarea:
    eliminar(id: number) {
        const actual = this._tareas.value; // .value = lectura síncrona del valor guardado
        //creo una lista nueva SIN esa tarea
        const nueva = actual.filter(t => t.id !== id);
        //emito la lista nueva
        this._tareas.next(nueva);
    }
}
