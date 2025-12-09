import { DataSource } from 'typeorm';
import { loadCSV } from './csv-loader';
import * as bcrypt from 'bcrypt';

import { User } from '../../users/user.entity';
import { Technician } from '../../technicians/technician.entity';
import { Client } from '../../clients/client.entity';
import { Category } from '../../categories/category.entity';
import { Ticket } from '../../tickets/ticket.entity';

export async function runSeeders(dataSource: DataSource) {
  console.log("🌱 Running CSV seeders...");

  const userRepo = dataSource.getRepository(User);
  const techRepo = dataSource.getRepository(Technician);
  const clientRepo = dataSource.getRepository(Client);
  const categoryRepo = dataSource.getRepository(Category);
  const ticketRepo = dataSource.getRepository(Ticket);

  // ---- USERS ----
  const users = await loadCSV('users.csv');

  // ENCRYPT PASSWORD FOR EACH USER
  for (const user of users) {
    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }
  }

  await userRepo.save(users);
  console.log("✔ Users seeded with encrypted passwords");

  // ---- TECHNICIANS ----
  const technicians = await loadCSV('technicians.csv');
  technicians.forEach(t => {
    t.user = { id: Number(t.userId) };
    delete t.userId;
  });
  await techRepo.save(technicians);
  console.log("✔ Technicians seeded");

  // ---- CLIENTS ----
  const clients = await loadCSV('clients.csv');
  clients.forEach(c => {
    c.user = { id: Number(c.userId) };
    delete c.userId;
  });
  await clientRepo.save(clients);
  console.log("✔ Clients seeded");

  // ---- CATEGORIES ----
  const categories = await loadCSV('categories.csv');
  await categoryRepo.save(categories);
  console.log("✔ Categories seeded");

  // ---- TICKETS ----
  const tickets = await loadCSV('tickets.csv');
  tickets.forEach(t => {
    t.category = { id: Number(t.categoryId) };
    t.client = { id: Number(t.clientId) };
    t.technician = t.technicianId ? { id: Number(t.technicianId) } : null;

    delete t.categoryId;
    delete t.clientId;
    delete t.technicianId;
  });
  await ticketRepo.save(tickets);
  console.log("✔ Tickets seeded");

  console.log("🎉 Seeding completed!");
}
