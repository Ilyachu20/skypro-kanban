import Column from "../Column/Column";
import Card from "../Card/Card";

function Main() {
  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          <div className="main__content">
            <Column title="Без статуса" className="main__column column">
              <Card color="_orange" theme="Web Design" />
              <Card color="_green" theme="Research" />
              <Card color="_orange" theme="Web Design" />
              <Card color="_purple" theme="Copywriting" />
              <Card color="_orange" theme="Web Design" />
            </Column>

            <Column title="Нужно сделать">
              <Card color="_green" theme="Research" />
            </Column>

            <Column title="В работе">
              <Card color="_green" theme="Research" />
              <Card color="_purple" theme="Copywriting" />
              <Card color="_orange" theme="Web Design" />
            </Column>

            <Column title="Тестирование">
              <Card color="_green" theme="Research" />
            </Column>

            <Column title="Готово">
              <Card color="_green" theme="Research" />
            </Column>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;
