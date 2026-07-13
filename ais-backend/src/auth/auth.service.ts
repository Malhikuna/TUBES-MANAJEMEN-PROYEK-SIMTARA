import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: any) {
    // 1. Cari user berdasarkan username (NIM/NIDN/admin)
    const user = await this.prisma.user.findUnique({
      where: { username: loginDto.username },
      include: {
        mahasiswa: { select: { namaLengkap: true, prodiId: true } },
        dosen: { select: { namaLengkap: true } },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Username atau Password salah!');
    }

    // 2. Verifikasi Password menggunakan Bcrypt (Sangat Aman)
    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Username atau Password salah!');
    }

    // 3. Buat Payload untuk JWT
    const payload = {
      sub: user.id,
      username: user.username,
      role: user.role,
      // Ambil nama dari profil yang sesuai
      nama:
        user.role === 'MAHASISWA'
          ? user.mahasiswa?.namaLengkap
          : user.role === 'DOSEN'
            ? user.dosen?.namaLengkap
            : 'Super Admin',
    };

    // 4. Return Token & Data User
    return {
      message: 'Login Berhasil',
      access_token: this.jwtService.sign(payload),
      user: payload,
    };
  }
}
