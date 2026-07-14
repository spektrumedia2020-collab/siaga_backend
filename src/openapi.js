const openapi = {
  openapi: '3.0.3',
  info: {
    title: 'SIAGA API',
    version: '0.1.0',
    description: 'REST API untuk aplikasi SIAGA, mencakup auth, mobile, sinkronisasi, keuangan, laporan, pasar, lapak, dan transaksi.'
  },
  servers: [
    { url: 'http://localhost:3000/api/v1', description: 'Local development server' }
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          message: { type: 'string' },
          code: { type: 'string' }
        },
        required: ['success', 'message', 'code']
      },
      LoginRequest: {
        type: 'object',
        properties: {
          username: { type: 'string' },
          password: { type: 'string' }
        },
        required: ['username', 'password']
      },
      LoginResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean' },
          token: { type: 'string' },
          user: {
            type: 'object',
            properties: {
              id: { type: 'integer' },
              username: { type: 'string' },
              nama: { type: 'string' },
              role: { type: 'string' }
            }
          }
        },
        required: ['success', 'token', 'user']
      },
      Pasar: {
        type: 'object',
        properties: {
          id_pasar: { type: 'integer' },
          kode_pasar: { type: 'string' },
          nama_pasar: { type: 'string' },
          created_at: { type: 'string', format: 'date-time' }
        }
      },
      Lapak: {
        type: 'object',
        properties: {
          id_lapak: { type: 'integer' },
          id_pasar: { type: 'integer' },
          id_sektor: { type: 'integer' },
          id_pemilik: { type: 'integer' },
          kode_lapak: { type: 'string' }
        }
      },
      Petugas: {
        type: 'object',
        properties: {
          id_petugas: { type: 'integer' },
          id_user: { type: 'integer' },
          kode_petugas: { type: 'string' },
          nama_petugas: { type: 'string' }
        }
      },
      Transaksi: {
        type: 'object',
        properties: {
          id_transaksi: { type: 'integer' },
          id_lapak: { type: 'integer' },
          id_petugas: { type: 'integer' },
          id_tarif: { type: 'integer' },
          jumlah_bayar: { type: 'number' },
          created_at: { type: 'string', format: 'date-time' }
        }
      }
    }
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/auth/login': {
      post: {
        summary: 'Login pengguna',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/LoginRequest' }
            }
          }
        },
        responses: {
          '200': { description: 'Login berhasil', content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Kredensial tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/mobile/scan-qr': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Scan QR lapak',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { qrCode: { type: 'string' } }, required: ['qrCode'] }
            }
          }
        },
        responses: {
          '200': { description: 'QR valid / informasi lapak', content: { 'application/json': { schema: { type: 'object' } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/mobile/transaksi': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat transaksi mobile',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object' }
            }
          }
        },
        responses: {
          '201': { description: 'Transaksi berhasil dibuat', content: { 'application/json': { schema: { type: 'object' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/mobile/absensi/check-in': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Absen check-in petugas',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idPetugas: { type: 'integer' }, latitude: { type: 'number' }, longitude: { type: 'number' } }, required: ['idPetugas', 'latitude', 'longitude'] }
            }
          }
        },
        responses: {
          '201': { description: 'Absensi check-in berhasil', content: { 'application/json': { schema: { type: 'object' } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/mobile/absensi/check-out': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Absen check-out petugas',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idPetugas: { type: 'integer' } }, required: ['idPetugas'] }
            }
          }
        },
        responses: {
          '200': { description: 'Absensi pulang berhasil', content: { 'application/json': { schema: { type: 'object' } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/sync/upload': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Upload data sinkronisasi',
        responses: {
          '200': { description: 'Sinkronisasi diterima', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    },
    '/sync/download': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Download data master untuk sinkronisasi',
        responses: {
          '200': { description: 'Data sinkronisasi didownload', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    },
    '/setoran': {
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat setoran keuangan',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idPetugas: { type: 'integer' }, jumlah: { type: 'number' } }, required: ['idPetugas', 'jumlah'] }
            }
          }
        },
        responses: {
          '201': { description: 'Setoran berhasil dibuat', content: { 'application/json': { schema: { type: 'object' } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/dashboard/today': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Ringkasan dashboard hari ini',
        responses: {
          '200': { description: 'Ringkasan berhasil diambil', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    },
    '/laporan/pad': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Laporan PAD',
        responses: {
          '200': { description: 'Laporan PAD berhasil diambil', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    },
    '/pasar': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Daftar semua pasar',
        responses: {
          '200': { description: 'Daftar pasar berhasil diperoleh', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      },
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat pasar baru',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { kodePasar: { type: 'string' }, namaPasar: { type: 'string' } }, required: ['kodePasar', 'namaPasar'] }
            }
          }
        },
        responses: {
          '201': { description: 'Pasar berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas.Pasar' } } } }
        }
      }
    },
    '/petugas': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Daftar petugas',
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' }, description: 'Cari kode atau nama petugas' },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } }
        ],
        responses: {
          '200': {
            description: 'Daftar petugas berhasil diperoleh',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { type: 'array', items: { $ref: '#/components/schemas.Petugas' } },
                    meta: { type: 'object', properties: { total: { type: 'integer' }, page: { type: 'integer' }, limit: { type: 'integer' } } }
                  },
                  required: ['success', 'data', 'meta']
                }
              }
            }
          },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } }
        }
      },
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat petugas baru',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  idUser: { type: 'integer' },
                  kodePetugas: { type: 'string' },
                  namaPetugas: { type: 'string' }
                },
                required: ['idUser', 'kodePetugas', 'namaPetugas']
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'Petugas berhasil dibuat',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { success: { type: 'boolean' }, data: { $ref: '#/components/schemas.Petugas' } },
                  required: ['success', 'data']
                }
              }
            }
          },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } }
        }
      }
    },
    '/petugas/{id}': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Lihat detail petugas',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': {
            description: 'Detail petugas ditemukan',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { success: { type: 'boolean' }, data: { $ref: '#/components/schemas.Petugas' } },
                  required: ['success', 'data']
                }
              }
            }
          },
          '404': { description: 'Petugas tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } }
        }
      },
      put: {
        security: [{ bearerAuth: [] }],
        summary: 'Perbarui data petugas',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idUser: { type: 'integer' }, kodePetugas: { type: 'string' }, namaPetugas: { type: 'string' } } }
            }
          }
        },
        responses: {
          '200': { description: 'Petugas berhasil diperbarui', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { $ref: '#/components/schemas.Petugas' } }, required: ['success', 'data'] } } } },
          '400': { description: 'Permintaan tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } }
        }
      },
      delete: {
        security: [{ bearerAuth: [] }],
        summary: 'Hapus petugas',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Petugas berhasil dihapus', content: { 'application/json': { schema: { type: 'object', properties: { success: { type: 'boolean' }, data: { type: 'object' } }, required: ['success'] } } } },
          '404': { description: 'Petugas tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } },
          '401': { description: 'Token tidak valid', content: { 'application/json': { schema: { $ref: '#/components/schemas.ErrorResponse' } } } }
        }
      }
    },
    '/pasar/{id}': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Lihat detail pasar',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Detail pasar ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas.Pasar' } } } },
          '404': { description: 'Pasar tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      },
      put: {
        security: [{ bearerAuth: [] }],
        summary: 'Perbarui data pasar',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { kodePasar: { type: 'string' }, namaPasar: { type: 'string' } } }
            }
          }
        },
        responses: {
          '200': { description: 'Pasar berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas.Pasar' } } } }
        }
      },
      delete: {
        security: [{ bearerAuth: [] }],
        summary: 'Hapus pasar',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Pasar berhasil dihapus', content: { 'application/json': { schema: { type: 'object' } } } },
          '404': { description: 'Pasar tidak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } } }
        }
      }
    },
    '/lapak': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Daftar lapak',
        responses: {
          '200': { description: 'Daftar lapak berhasil diperoleh', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      },
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat lapak baru',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  idPasar: { type: 'integer' },
                  idSektor: { type: 'integer' },
                  idPemilik: { type: 'integer' },
                  kodeLapak: { type: 'string' }
                },
                required: ['idPasar', 'idSektor', 'idPemilik', 'kodeLapak']
              }
            }
          }
        },
        responses: {
          '201': { description: 'Lapak berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas.Lapak' } } } }
        }
      }
    },
    '/lapak/{id}': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Lihat detail lapak',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Detail lapak ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas.Lapak' } } } }
        }
      },
      put: {
        security: [{ bearerAuth: [] }],
        summary: 'Perbarui lapak',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idPasar: { type: 'integer' }, idSektor: { type: 'integer' }, idPemilik: { type: 'integer' }, kodeLapak: { type: 'string' } } }
            }
          }
        },
        responses: {
          '200': { description: 'Lapak berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas.Lapak' } } } }
        }
      },
      delete: {
        security: [{ bearerAuth: [] }],
        summary: 'Hapus lapak',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Lapak berhasil dihapus', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    },
    '/transaksi': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Daftar transaksi',
        responses: {
          '200': { description: 'Daftar transaksi berhasil diperoleh', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      },
      post: {
        security: [{ bearerAuth: [] }],
        summary: 'Buat transaksi baru',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { idLapak: { type: 'integer' }, idPetugas: { type: 'integer' }, idTarif: { type: 'integer' }, jumlahBayar: { type: 'number' } }, required: ['idLapak', 'idPetugas', 'idTarif', 'jumlahBayar'] }
            }
          }
        },
        responses: {
          '201': { description: 'Transaksi berhasil dibuat', content: { 'application/json': { schema: { $ref: '#/components/schemas.Transaksi' } } } }
        }
      }
    },
    '/transaksi/{id}': {
      get: {
        security: [{ bearerAuth: [] }],
        summary: 'Lihat detail transaksi',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Detail transaksi ditemukan', content: { 'application/json': { schema: { $ref: '#/components/schemas.Transaksi' } } } }
        }
      },
      put: {
        security: [{ bearerAuth: [] }],
        summary: 'Perbarui transaksi',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: false,
          content: {
            'application/json': {
              schema: { type: 'object', properties: { jumlahBayar: { type: 'number' } } }
            }
          }
        },
        responses: {
          '200': { description: 'Transaksi berhasil diperbarui', content: { 'application/json': { schema: { $ref: '#/components/schemas.Transaksi' } } } }
        }
      },
      delete: {
        security: [{ bearerAuth: [] }],
        summary: 'Hapus transaksi',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Transaksi berhasil dihapus', content: { 'application/json': { schema: { type: 'object' } } } }
        }
      }
    }
  }
};

export default openapi;
