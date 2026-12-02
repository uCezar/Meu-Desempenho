from db import db

class Avaliacao(db.Model):

    id_avaliacao = db.Column(db.Integer, primary_key=True)

    id_disciplina = db.Column(
        db.Integer,
        db.ForeignKey("disciplina.id_materia"),
        nullable=False
    )

    id_usuario = db.Column(
        db.Integer,
        db.ForeignKey("usuario.id"),
        nullable=False
    )

    nota = db.Column(db.Numeric(3, 1), nullable=False)
    descricao = db.Column(db.String(320), nullable=False)
    prova_atividade = db.Column(db.String(20), nullable=False)
    bimestre = db.Column(db.String(20), nullable=False)

    disciplina = db.relationship("Disciplina", backref="avaliacoes")
    usuario = db.relationship("Usuario", backref="avaliacoes")
