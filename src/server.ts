import { App } from "./configuration/app.configuration";

class Server {
  private app: App;
  constructor() {
    this.app = new App();
    this.start();
  }
  public async start() {
    const port = Number(process.env.PORT) || 6060;
    this.app.listen(port);
  }
}

new Server();
