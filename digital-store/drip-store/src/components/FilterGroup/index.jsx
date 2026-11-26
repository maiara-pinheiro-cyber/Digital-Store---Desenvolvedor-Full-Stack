import "./style.css";

function FilterGroup({ title, inputType, options, name, selected = [], onChange }) {
  return (
    <div className="grupo-filtro">
      <h3 className="grupo-titulo">{title}</h3>
      {options.map((opcao) => {
        const valor = opcao.value || opcao.text;

        return (
          <label key={valor} className="filtro-opcao">
            <input
              type={inputType}
              name={name}
              value={valor}
              checked={selected.includes(valor)}
              onChange={() => onChange(name, valor, inputType)}
            />
            {opcao.text}
          </label>
        );
      })}
    </div>
  );
}

export default FilterGroup;
