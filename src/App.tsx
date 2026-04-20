import { Button } from "./components/Button";
import { RequestCard } from "./components/RequestCard";
import { StatusPill } from "./components/StatusPill";
import { Tabs } from "./components/Tabs";
import { TextField } from "./components/TextField";

const tabItems = [
  { label: "Данные по аукциону", active: true },
  { label: "Ход торгов" },
  { label: "История аукциона" },
  { label: "Горячая заявка", disabled: true }
];

export default function App() {
  return (
    <main className="app">
      <section className="app-hero">
        <div>
          <span className="eyebrow">React + Storybook Scaffold</span>
          <h1>Logistics Design System</h1>
          <p>
            Базовый developer-facing слой для дальнейшей сборки библиотеки компонентов,
            документации и GitHub review workflow.
          </p>
        </div>
        <div className="hero-actions">
          <Button variant="outline">Экспорт данных</Button>
          <Button variant="secondary">Новая заявка</Button>
        </div>
      </section>

      <section className="app-section">
        <div className="section-heading">
          <span className="eyebrow">Foundations</span>
          <h2>Interactive preview</h2>
        </div>
        <div className="showcase-grid">
          <div className="showcase-card">
            <h3>Buttons</h3>
            <div className="stack-row">
              <Button variant="primary">Принять предложение</Button>
              <Button variant="secondary">Новая заявка</Button>
              <Button variant="outline">Заявки</Button>
            </div>
          </div>
          <div className="showcase-card">
            <h3>Status</h3>
            <div className="stack-row">
              <StatusPill tone="warning">На подтверждении ТК</StatusPill>
              <StatusPill tone="success">Доставлено</StatusPill>
              <StatusPill tone="danger">Отклонена ТК</StatusPill>
            </div>
          </div>
          <div className="showcase-card">
            <h3>Tabs</h3>
            <Tabs items={tabItems} />
          </div>
          <div className="showcase-card">
            <h3>Field</h3>
            <TextField label="Начальная цена" value="67 000" readOnly />
          </div>
        </div>
      </section>

      <section className="app-section">
        <div className="section-heading">
          <span className="eyebrow">Pattern</span>
          <h2>Request card</h2>
        </div>
        <RequestCard
          accent="warning"
          id="№ 226570"
          status={<StatusPill tone="warning">На подтверждении ТК</StatusPill>}
          transportType="LTL"
          transportLink="к FTL № 227332"
          fromDate="26.10.2022"
          toDate="29.10.2022"
          fromLocation="Москва"
          fromCompany='АО "КАЛИНОВ РОДНИК"'
          toLocation="РЦ Екатеринбург"
          toCompany='АО "Тандер"'
          carrier="FM Logistic"
          cargo="Non-Food, тент, 20т"
          order="26 паллет"
          weight="234 кг"
          price="99 777 ₽"
        />
      </section>
    </main>
  );
}
