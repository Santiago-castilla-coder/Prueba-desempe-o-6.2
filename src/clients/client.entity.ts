import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Ticket } from '../tickets/ticket.entity';

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  name: string;

  @Column({ length: 150, nullable: true })
  company: string;

  @Column({ name: 'contact_email', length: 150 })
  contactEmail: string;

  @OneToOne(() => User, (user) => user.client, { eager: true })
  @JoinColumn({ name: 'user_id' }) // FK user_id
  user: User;

  @OneToMany(() => Ticket, (ticket) => ticket.client)
  tickets: Ticket[];
}
