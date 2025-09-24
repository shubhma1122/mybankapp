import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Database } from 'arangojs';

@Injectable()
export class ArangoService implements OnModuleInit {
  db: any;
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    const dbConfig = {
      url: this.configService.get('ARANGO_URL'),
      databaseName: this.configService.get('ARANGO_DB_NAME'),
      auth: {
        username: this.configService.get('ARANGO_USERNAME'),
        password: this.configService.get('ARANGO_PASSWORD'),
      },
    };

    this.db = new Database(dbConfig);

    let db = this.db;

    const vertex = ['case', 'email', 'device', 'mobile', 'ip', 'supernode'];
    const edges = ['has_email', 'has_device', 'has_mobile', 'has_ip', 'is_P1'];
    for (const name of vertex) {
      if (!(await db.collection(name).exists())) {
        await db.collection(name).create();
      }
    }
    for (const name of edges) {
      if (!(await db.collection(name).exists())) {
        await db.collection(name).create({ type: 3 }); // 3 = edge collection
      }
    }
    await db.query(`
        UPSERT { _key: 'qnode' }
        INSERT { _key: 'qnode' }
        UPDATE { }
        IN supernode
      `);
  }

  // ✅ Getter method for use in other services
  getDB(): Database {
    return this.db;
  }
}
