import { Building2 } from "lucide-react";

import type { Payer } from "../../domain/order/types";

interface BuyerDetailsProps {
  payer: Payer;
}

export function BuyerDetails({
  payer,
}: BuyerDetailsProps) {
  return (
    <section
      className="panel buyer-details"
      aria-labelledby="buyer-heading"
    >
      <div className="section-heading">
        <h2 id="buyer-heading">
          Реквизиты плательщика
        </h2>

        {payer.isFictional && (
          <span className="status-badge status-badge--neutral">
            Учебные данные
          </span>
        )}
      </div>

      <div className="buyer-details__name">
        <div className="document-icon">
          <Building2 size={22} />
        </div>

        <strong>{payer.name}</strong>
      </div>

      <dl className="buyer-details__grid">
        <div>
          <dt>ИНН</dt>
          <dd>{payer.inn}</dd>
        </div>

        <div>
          <dt>КПП</dt>
          <dd>{payer.kpp}</dd>
        </div>

        <div>
          <dt>Адрес</dt>
          <dd>{payer.address}</dd>
        </div>

        <div>
          <dt>Email</dt>
          <dd>{payer.email}</dd>
        </div>
      </dl>

      <p className="document-note">{payer.note}</p>
    </section>
  );
}