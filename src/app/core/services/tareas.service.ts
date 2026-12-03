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
    agregar(tarea: Omit<Tarea, 'id'>) {
        const actual = this._tareas.value;

        //Busca el mayor de la listya y añade uno, si falla (vacío), empieza en 1 
        const nuevoId = actual.length > 0
            ? Math.max(...actual.map(t => t.id)) + 1
            : 1;

        const nuevaTarea: Tarea = {
            ...tarea,
            id: nuevoId
        };

        //Copia la lista y añade la nueva tarea
        this._tareas.next([...actual, nuevaTarea]);
    }

    //Elimina la tarea:
    eliminar(id: number) {
        const actual = this._tareas.value;
        //creo una lista nueva SIN esa tarea
        const nueva = actual.filter(t => t.id !== id);
        //emito la lista nueva
        this._tareas.next(nueva);
    }
}
