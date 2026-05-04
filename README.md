**Overtime Calculator — Contexto del producto**

**¿Qué es?**
Una calculadora de horas laborales inteligente que toma rangos de tiempo reales (ej. 7:30–22:00) y los descompone automáticamente en segmentos según el tipo de hora, aplicando los recargos legales correspondientes.

**Flujo principal**
El usuario ingresa días trabajados con sus rangos horarios. La app parsea cada rango y lo fragmenta en segmentos: horas ordinarias, nocturnas, dominicales/festivas, y combinaciones (ej. nocturna dominical). Cada segmento muestra la cantidad de horas, el porcentaje de recargo, y el valor resultante. Al final del mes, consolida el total a pagar.

**Inputs del usuario**
- Salario base mensual (para calcular valor hora)
- Días: fecha + rango horario (ej. lunes 7:30–22:00)
- Tipo de día: hábil / dominical / festivo (o auto-detectado por fecha)

**Outputs**
- Desglose por segmento de cada día: horas ordinarias, nocturnas, extra diurna, extra nocturna, dominical, nocturna dominical
- Porcentaje de recargo de cada segmento
- Valor en pesos por segmento
- Resumen mensual: total horas por tipo, total a pagar

**Configuración por país**
Presets con los valores legales de recargo según legislación local (Colombia, México, etc.). El usuario puede modificar cualquier porcentaje manualmente si su contrato difiere de la ley. Los presets son el punto de partida, no una restricción.

**Configuración editable**
- Hora inicio jornada ordinaria (ej. 6:00am)
- Hora fin jornada ordinaria (ej. 7:00pm en Colombia)
- Porcentajes de recargo por tipo de hora
- Valor hora ordinaria (calculado desde salario o ingresado manualmente)
- Horas ordinarias por día (ej. 8h)

**Lógica de parsing de segmentos (Colombia por defecto)**

```
Rango ingresado: 7:30 – 22:00 (día hábil lunes)

→ 7:30  – 9:00   = 1.5h ordinarias        (0% recargo)
→ 9:00  – 17:30  = 8h   ordinarias        (0% recargo)  ← tope 8h
→ 17:30 – 21:00  = 3.5h extra diurna      (+25%)
→ 21:00 – 22:00  = 1h   extra nocturna    (+75%)
```

**Stack**
Next.js + TanStack Form + TypeScript. Deploy en Vercel. Open source en GitHub (`overtime-calculator`). Soporte i18n para múltiples países desde la arquitectura inicial.

**Principio de diseño**
La complejidad legal es invisible para el usuario — él solo pone el rango horario y la app hace el trabajo de interpretación. Los recargos están ahí si quiere entenderlos, pero no son obligatorios para operar la calculadora.
