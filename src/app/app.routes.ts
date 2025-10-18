import { Component } from '@angular/core';
import { Routes } from '@angular/router';  
import { MainLayoutComponent } from './core/layout/main-layout/main-layout.component';

export const routes: Routes = [ 
     {
    path: '',
    component: MainLayoutComponent
    ,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
      },
     
    ]
  },
]

