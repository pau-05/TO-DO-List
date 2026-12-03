import { Routes } from '@angular/router';
import { TareasPageComponent } from './features/tareas/components/tareas-page/tareas-page.component';

export const routes: Routes = [
  {
    path: 'tareas',
    component: TareasPageComponent
  },
  {
    path: '',
    redirectTo: 'tareas',
    pathMatch: 'full'
  }
];
