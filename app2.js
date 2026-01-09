function getUserId() {
  return document.getElementById("userIdInput").value;
}

function log(msg) {
  const output = document.getElementById("output");
  output.textContent += msg + "\n";
}

function limpiar() {
  document.getElementById("output").textContent = "";
}

function iniciarCarga() {
  const bar = document.getElementById("progressBar");
  bar.style.width = "100%";
  bar.textContent = "Procesando...";
}

function finalizarCarga() {
  const bar = document.getElementById("progressBar");
  bar.style.width = "0%";
  bar.textContent = "Esperando...";
}

function mostrarError(err) {
  log("ERROR: " + err);
  finalizarCarga();
}

function setTituloResultado(texto) {
  document.getElementById("title-result").textContent = texto;
}

const obtenerUsuario = (id, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!id) return callback("ID de usuario no proporcionado.", null);
    const usuario = { id: id, nombre: "John Doe", email: "john.doe@example.com" };
    callback(null, usuario);
  }, demora);
};

const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) return callback("Error al buscar posts.", null);
    const posts = [{ id: 101, titulo: "Mi primer post" }, { id: 102, titulo: "Mi segundo post" }];
    callback(null, posts);
  }, demora);
};

const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) return callback("Error al buscar comentarios.", null);
    const comentarios = [{ id: 1, texto: "¡Excelente!" }, { id: 2, texto: "Informativo." }];
    callback(null, comentarios);
  }, demora);
};

const obtenerUsuarioPromesa = (id) => {
  return new Promise((resolve, reject) => {
    obtenerUsuario(id, (err, data) => (err ? reject(err) : resolve(data)));
  });
};

const obtenerPostsPromesa = (userId) => {
  return new Promise((resolve, reject) => {
    obtenerPosts(userId, (err, data) => (err ? reject(err) : resolve(data)));
  });
};

const obtenerComentariosPromesa = (postId) => {
  return new Promise((resolve, reject) => {
    obtenerComentarios(postId, (err, data) => (err ? reject(err) : resolve(data)));
  });
};

function ejecutarCallbacks() {
  const id = getUserId();
  limpiar();
  setTituloResultado("Resultado — Callbacks (Callback Hell)");
  iniciarCarga();

  obtenerUsuario(id, (errorUsuario, usuario) => {
    if (errorUsuario) return mostrarError(errorUsuario);
    log(`Usuario: ${usuario.nombre}`);

    obtenerPosts(usuario.id, (errorPosts, posts) => {
      if (errorPosts) return mostrarError(errorPosts);
      log(`Post: ${posts[0].titulo}`);

      obtenerComentarios(posts[0].id, (errorComentarios, comentarios) => {
        if (errorComentarios) return mostrarError(errorComentarios);
        log(`Comentarios: ${JSON.stringify(comentarios)}`);
        finalizarCarga();
      });
    });
  });
}

function ejecutarPromesas() {
  const id = getUserId();
  limpiar();
  setTituloResultado("Resultado — Promesas (.then)");
  iniciarCarga();

  obtenerUsuarioPromesa(id)
    .then((usuario) => {
      log(`Usuario: ${usuario.nombre}`);
      return obtenerPostsPromesa(usuario.id);
    })
    .then((posts) => {
      log(`Post: ${posts[0].titulo}`);
      return obtenerComentariosPromesa(posts[0].id);
    })
    .then((comentarios) => {
      log(`Comentarios: ${JSON.stringify(comentarios)}`);
      finalizarCarga();
    })
    .catch((error) => mostrarError(error));
}

async function ejecutarAsync() {
  const id = getUserId();
  limpiar();
  setTituloResultado("Resultado — Async / Await");
  iniciarCarga();

  try {
    const usuario = await obtenerUsuarioPromesa(id);
    log(`Usuario: ${usuario.nombre}`);

    const posts = await obtenerPostsPromesa(usuario.id);
    log(`Post: ${posts[0].titulo}`);

    const comentarios = await obtenerComentariosPromesa(posts[0].id);
    log(`Comentarios: ${JSON.stringify(comentarios)}`);
    
    finalizarCarga();
  } catch (error) {
    mostrarError(error);
  }
}