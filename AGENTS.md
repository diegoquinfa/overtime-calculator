## Project

- **Stack:** Next.js 16 + TypeScript + Tailwind v4 + Zustand + next-intl
- **Package manager:** pnpm
- **UI:** shadcn/ui (base-ui, custom style)
- **Icons:** lucide-react 1.0, strokeWidth={1.5}, h-4 w-4 default
- **Flags:** flag-icons (class `fi fi-XX`)

Usa siempre la skill `caveman` que se encuentra en `.agents\skills\caveman\SKILL.md`

Si vas a crear o actualizar una nueva vista o componente tienes que seguir las siguientes reglas absolutas:
 - Analiza cuales componentes vas a usar, revisa si existe en shadcn `src\modules\ui\components` y evita diseñar de cero o escribir de más estilos tailwind que ya tienen.
 - Cuando vayas a usar un componente de shadcn revisa la skill `shadcn` en `.agents\skills\shadcn\SKILL.md`
 - Estamos usando la versión 1.0 de lucide-icons para iconos de marcas utiliza @icons-pack/react-simple-icons
 - Si se necesita un store global utiliza zustand, pero primero evulua si es necesario un store global
