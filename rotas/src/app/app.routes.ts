import { Routes } from '@angular/router';
import { Resenha } from './resenha/resenha';
import { Tropa } from './tropa/tropa';
import { Big } from './big/big';

export const routes: Routes = [
    { path: 'resenha', component: Resenha },
    { path: 'tropa', component: Tropa },
    {path: 'big', component: Big}
];
