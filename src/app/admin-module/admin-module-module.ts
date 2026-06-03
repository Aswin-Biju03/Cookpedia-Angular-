import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminModuleRoutingModule } from './admin-module-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { Users } from './users/users';
import { Downloads } from './downloads/downloads';
import { Feedbacks } from './feedbacks/feedbacks';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { Sidebar } from './sidebar/sidebar';

@NgModule({
  declarations: [Dashboard, Users, Downloads, Feedbacks, ManageRecipe, Sidebar],
  imports: [CommonModule, AdminModuleRoutingModule],
})
export class AdminModuleModule {}
