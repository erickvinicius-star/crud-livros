const yup = require('yup');

const schemaCriar = yup.object().shape({
  titulo: yup.string().required(),
  autor: yup.string().required(),
  editora: yup.string().required(),
  ano: yup.number().required(),
  preco: yup.number().positive().required()
});

const schemaAtualizar = yup.object().shape({
  titulo: yup.string(),
  autor: yup.string(),
  editora: yup.string(),
  ano: yup.number(),
  preco: yup.number().positive()
});

function validarCriacao(req, res, next) {
  schemaCriar.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => res.status(400).json({ erros: err.errors }));
}

function validarAtualizacao(req, res, next) {
  schemaAtualizar.validate(req.body, { abortEarly: false })
    .then(() => next())
    .catch(err => res.status(400).json({ erros: err.errors }));
}

module.exports = { validarCriacao, validarAtualizacao };
