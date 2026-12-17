import { rootRoute } from "./root.route.js";
import produtoRoute from "../modules/produto/produto.route.js";
import pessoaRoute from "../modules/pessoa/pessoa.route.js";
import loginRoute from "../modules/login/login.route.js";

function routes(app) {

    app.use(rootRoute);
    app.use(loginRoute);
    app.use(produtoRoute);
    app.use(pessoaRoute);

};

export default routes;
