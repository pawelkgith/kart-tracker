import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from "typeorm"
import { Session } from "../../sessions/entities/session.entity.js";

@Entity('tracks')
export class Track {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 150 })
    name: string;

    @Column({ length: 100 })
    city: string;

    @CreateDateColumn()
    createdAt: Date;

    @Column({ type: 'int', nullable: true })
    lengthMeters: number | null;

    @OneToMany(() => Session, (session) => session.track)
    sessions: Session[];
}
