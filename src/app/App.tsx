import { ConfigProvider } from "antd";

import ruRU from "antd/locale/ru_RU";

function App() {
  return (
    <ConfigProvider locale={ruRU}>
      <main>
        <h1>Кабинет покупателя</h1>
      </main>
    </ConfigProvider>
  );
}

export default App;