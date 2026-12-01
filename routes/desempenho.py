from services.desempenho import obter_dados_desempenho
from flask import Blueprint, render_template
from flask_login import login_required

desempenho_bp = Blueprint("desempenho", __name__)


@desempenho_bp.route("/desempenho")
@login_required
def pagina_desempenho():

    dados_desempenho = obter_dados_desempenho()

    return render_template(
        "desempenho.html",
        dados_desempenho=dados_desempenho
    )
