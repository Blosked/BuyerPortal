import {
  Download,
  FileText,
} from "lucide-react";

import type {
  Invoice,
  PaymentStatus,
} from "../../domain/order/types";

import {
  PAYMENT_LABELS,
} from "../../domain/order/statuses";

import { formatMoney } from "../../utils/formatters";

interface InvoiceSectionProps {
  invoice: Invoice | null;
  paymentStatus: PaymentStatus;
}

export function InvoiceSection({
  invoice,
  paymentStatus,
}: InvoiceSectionProps) {
  return (
    <section
      className="panel invoice-section"
      aria-labelledby="invoice-heading"
    >
      <div className="invoice-section__heading">
        <div className="document-icon">
          <FileText size={23} />
        </div>

        <div>
          <h2 id="invoice-heading">Счёт на оплату</h2>

          <p className="muted">
            {invoice
              ? `№ ${invoice.number}`
              : "Документ пока не сформирован"}
          </p>
        </div>
      </div>

      <div className="invoice-payment">
        <span className="muted">Статус оплаты</span>

        <span
          className={`status-badge status-badge--${
            paymentStatus === "paid"
              ? "success"
              : paymentStatus === "unpaid"
                ? "warning"
                : "neutral"
          }`}
        >
          {PAYMENT_LABELS[paymentStatus]}
        </span>
      </div>

      {invoice ? (
        <>
          <div className="invoice-total">
            <span>
              Сумма счёта ({invoice.itemIds.length} поз.)
            </span>

            <strong>
              {formatMoney(invoice.totalKopecks)}
            </strong>
          </div>

          <a
            href={invoice.url}
            download={invoice.filename}
            className="download-button"
          >
            <Download size={18} />
            Скачать счёт PDF
          </a>

          <p className="document-note">
            {invoice.note}
          </p>
        </>
      ) : (
        <p className="document-note">
          Счёт появится после подготовки предложения.
        </p>
      )}
    </section>
  );
}