from db import db

class Disciplina(db.Model):
    id_materia = db.Column(db.Integer, primary_key=True)
    materia = db.Column(db.String(15), nullable=False)
  
    id_aluno= db.Column(
      db.Integer,
      db.ForeignKey("usuario.id")
    )
  
    aluno = db.relationship("Usuario", backref="disciplinas")
