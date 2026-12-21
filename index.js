const SMTPServer = require("smtp-server").SMTPServer
const server = new SMTPServer({
  allowInsecureAuth: true,
  authOptional:true,
  onConnect(session, cb) {
    Console.log(`onConnect`, session.id);
    cb();//Accept the connection
  },

  onMailFrom(address, session, cb) {
    Console.log(`onMailFrom`, address.address, session.id);
    cb();
  },

  onRcptTo(address, session, cb) {
    Console.log(`onRcptTo`, address.address, session.id);
    cb();
  },

  onData(stream, session, cb) {
    stream.on('data', (data) => Console.log(`onData ${data.toString()}`));
    stream.on('end', cb);
  }



})


server.listen(25, () => console.log("server runnning on port 25"));
