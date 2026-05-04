### Filosofía Visual

El sistema sigue una estética **Vercel-inspired**: minimalista, utilitaria, con jerarquía definida exclusivamente por **contraste de color** y **tipografía**. No hay decoración superflua — las formas se definen por el color de fondo, no por bordes.

---

### 1. Sistema de Colores (Dark-only)

**Superficies (3 niveles de profundidad):**

```plaintext
--background: #0a0a0d    → Fondo de página (nivel 0)
--card: #111116          → Cards y contenedores principales (nivel 1)
--secondary: #19191f     → Inputs, bloques internos, métricas (nivel 2)
```

**Regla crítica:** Las cards **NO tienen borde**. Su forma se percibe únicamente por el contraste entre `#111116` (card) y `#0a0a0d` (background). Cuando necesites un bloque interno dentro de una card, usa `bg-secondary` (`#19191f`).

**Texto:**

```plaintext
--foreground: #f0eeff         → Texto principal (ligeramente violeta)
--muted-foreground: #a0a0c0   → Texto secundario/terciario
```

**Marca:**

```plaintext
--brand: #7c6aee              → Color primario (violeta)
--brand-soft: #9b87f5         → Para valores numéricos destacados (totales, resultados)
--brand-tint: rgba(124,106,238,0.1)   → Fondo sutil para badges/iconos
```

**Semánticos:**

```plaintext
--success: #22c55e / bg: rgba(34,197,94,0.12)
--warning: #f59e0b / bg: rgba(245,158,11,0.12)
--error: #ef4444   / bg: rgba(239,68,68,0.12)
```

---

### 2. Tipografía

**Familias:**

- `font-sans` (Plus Jakarta Sans) → Todo el UI: labels, headings, body
- `font-mono` (JetBrains Mono) → **Exclusivamente valores numéricos**: precios, horas, porcentajes, inputs de tiempo/dinero


**Jerarquía de tamaños:**

```plaintext
Heading principal:    text-[20px] font-semibold text-foreground
Heading secundario:   text-[15px] font-medium text-foreground
Labels:               text-[12px] font-medium uppercase tracking-wider text-muted-foreground
Body:                 text-[13px] text-foreground
Caption/hint:         text-[12px] text-muted-foreground
Valores destacados:   font-mono text-[18px] font-medium text-brand-soft tabular-nums
Valores normales:     font-mono text-[15px] text-foreground tabular-nums
Valores pequeños:     font-mono text-[13px] text-foreground tabular-nums
```

**Regla crítica:** Siempre usar `tabular-nums` en valores numéricos para alineación consistente.

---

### 3. Border Radius

**Valor global: 0 (esquinas cuadradas)**

```plaintext
rounded-none  → Cards, buttons, inputs, badges, todo
```

No uses `rounded-md`, `rounded-lg`, ni valores arbitrarios como `rounded-[10px]`. El sistema es completamente angular, sin curvas.

---

### 4. Bordes

**Filosofía:** Los bordes son **funcionales, no decorativos**.

**Dónde SÍ usar borde:**

- Inputs (text, time, date, select) → `border border-border` (1px, `#222228`)
- Divisores internos entre secciones → `border-t border-border` o `divide-y divide-border`
- Buttons secundarios/outline → `border border-border`


**Dónde NO usar borde:**

- Cards y contenedores principales → Solo `bg-card`, sin borde
- Bloques internos de métricas → Solo `bg-secondary`, sin borde
- Badges → Solo color de fondo, sin borde


**Focus state:** `focus:border-brand` (cambia a violeta)

---

### 5. Espaciado

**Padding interno de cards:**

```plaintext
p-5 md:p-6  → Cards principales (20px mobile, 24px desktop)
p-4         → Secciones internas, rows
p-3         → Bloques compactos
```

**Gap entre elementos:**

```plaintext
gap-6       → Entre cards/secciones principales
gap-4       → Entre grupos de inputs
gap-3       → Entre inputs relacionados
gap-2       → Entre elementos inline (icon + text, badge + label)
```

**Margin bottom para labels:**

```plaintext
mb-2        → Después de un label antes del input
mb-1.5      → Labels más compactos
```

---

### 6. Componentes Clave

#### Card Container

```typescriptreact
<div className="bg-card">
  {/* contenido */}
</div>
```

Sin borde, sin rounded. El contraste de color define la forma.

#### Input Field

```typescriptreact
<input
  className="w-full rounded-none border border-border bg-input px-3 py-2.5 text-[13px] text-foreground focus:outline-none focus:border-brand transition-colors"
/>
```

#### Input con icono

```typescriptreact
<div className="relative">
  <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" strokeWidth={1.5} />
  <input className="... pl-10" />
</div>
```

#### Label

```typescriptreact
<label className="block text-[12px] font-medium uppercase tracking-wider text-muted-foreground mb-2">
  Nombre del campo
</label>
```

#### Badge de tipo/estado

```typescriptreact
<span
  className="inline-flex items-center rounded-none px-2.5 py-[3px] text-[11px] font-medium"
  style={{ background: "rgba(34,197,94,0.12)", color: "#22c55e" }}
>
  Ordinaria
</span>
```

#### Bloque de métrica

```typescriptreact
<div className="bg-secondary p-4">
  <span className="block text-[12px] font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
    Valor hora
  </span>
  <span className="font-mono text-[15px] font-medium text-foreground tabular-nums">
    $12,500
  </span>
</div>
```

#### Valor total destacado

```typescriptreact
<span className="font-mono text-[18px] font-medium text-brand-soft tabular-nums">
  $1,250,000
</span>
```

#### Botón primario

```typescriptreact
<button className="inline-flex items-center gap-1.5 bg-brand text-primary-foreground px-4 py-2 text-[13px] font-medium hover:bg-brand-hover transition-colors">
  <Icon className="h-4 w-4" strokeWidth={1.5} />
  Texto
</button>
```

#### Botón icono (outline)

```typescriptreact
<button className="flex h-[42px] w-[42px] items-center justify-center rounded-none border border-border bg-input text-muted-foreground hover:text-error hover:border-error transition-colors">
  <Trash2 className="h-4 w-4" strokeWidth={1.5} />
</button>
```

#### Divisor entre secciones

```typescriptreact
<div className="border-t border-border px-4 py-4">
  {/* siguiente sección */}
</div>
```

---

### 7. Iconos

- Librería: `lucide-react`
- Tamaño estándar: `h-4 w-4` (16px)
- Stroke: `strokeWidth={1.5}`
- Color: `text-muted-foreground` (inactivo) o `text-foreground` (activo)
- En headers/títulos: `h-5 w-5` con `text-brand`


---

### 8. Transiciones

Todas las interacciones usan:

```plaintext
transition-colors duration-150
```

No usar animaciones complejas, transforms, ni efectos de escala.

---

### 9. Resumen de Reglas Absolutas

1. **NO borders en cards** — solo contraste de color
2. **NO border-radius** — todo es `rounded-none`
3. **Valores numéricos siempre en `font-mono` + `tabular-nums`**
4. **Totales/resultados en `text-brand-soft` (`#9b87f5`)**
5. **Labels siempre uppercase + tracking-wider + text-[12px]**
6. **Inputs tienen borde, cards no**
7. **3 niveles de superficie**: background → card → secondary
8. **Iconos a 1.5 strokeWidth, 16px default**
