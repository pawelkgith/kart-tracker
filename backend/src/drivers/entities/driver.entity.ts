import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from "typeorm";
import { Session } from "../../sessions/entities/session.entity.js";
import { aesGcmTransformer } from "../../common/crypto.transformer.js";

@Entity('drivers')
export class Driver {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100 })
    nickname: string;

    @Column({ unique: true, length: 150 })
    email: string;

    @Column({ type: 'text', nullable: true, transformer: aesGcmTransformer })
    phoneEncrypted: string | null

    @CreateDateColumn()
    createdAt: Date;

    @OneToMany(() => Session, (session) => session.driver)
    sessions: Session[];
}
