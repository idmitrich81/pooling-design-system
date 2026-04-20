import type { ReactNode } from "react";

type AccentTone = "warning" | "success";

type RequestCardProps = {
  accent?: AccentTone;
  id: string;
  status: ReactNode;
  transportType: string;
  transportLink: string;
  fromDate: string;
  toDate: string;
  fromLocation: string;
  fromCompany: string;
  toLocation: string;
  toCompany: string;
  carrier: string;
  cargo: string;
  order: string;
  weight: string;
  price: string;
};

export function RequestCard({
  accent = "warning",
  id,
  status,
  transportType,
  transportLink,
  fromDate,
  toDate,
  fromLocation,
  fromCompany,
  toLocation,
  toCompany,
  carrier,
  cargo,
  order,
  weight,
  price
}: RequestCardProps) {
  return (
    <article className="request-card">
      <div className={`request-card__accent request-card__accent--${accent}`} />
      <div className="request-card__body">
        <div className="request-card__head">
          <strong>{id}</strong>
          {status}
        </div>
        <div className="request-card__grid">
          <div className="request-card__item">
            <span className="request-card__meta">Тип перевозки</span>
            <strong>{transportType}</strong>
            <a href="#">{transportLink}</a>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Дата отправки</span>
            <strong>{fromDate}</strong>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Дата доставки</span>
            <strong>{toDate}</strong>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Место отправки</span>
            <strong>{fromLocation}</strong>
            <span>{fromCompany}</span>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Место доставки</span>
            <strong>{toLocation}</strong>
            <span>{toCompany}</span>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Перевозчик</span>
            <strong>{carrier}</strong>
            <span>{cargo}</span>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Заказ</span>
            <strong>{order}</strong>
            <span>{weight}</span>
          </div>
          <div className="request-card__item">
            <span className="request-card__meta">Стоимость</span>
            <strong>{price}</strong>
            <span>(Без НДС)</span>
          </div>
        </div>
      </div>
    </article>
  );
}
