# GUÍA DE DESPLIEGUE EN PRODUCCIÓN: SUPABASE & VERCEL
## VERIFICACIÓN STOCK CARRO DE PARO Y KITS — ADT-SRF-FR-025 Versión 2.0
### Clínica Santillana

---

## PARTE 1: DESPLIEGUE DEL BACKEND Y SEGURIDAD EN SUPABASE

### Paso 1.1: Crear el Proyecto en Supabase
1. Ingresa a [https://supabase.com/dashboard](https://supabase.com/dashboard) e inicia sesión con tu cuenta de GitHub o correo.
2. Haz clic en **"New Project"**.
3. Configura:
   - **Name**: `clinica-santillana-carro-paro`
   - **Database Password**: Genera una contraseña segura y guárdala.
   - **Region**: Selecciona `South America (São Paulo)` o `East US (North Virginia)` para menor latencia.
4. Haz clic en **"Create new project"** y espera ~1 minuto a que la base de datos se aprovisione.

### Paso 1.2: Ejecutar el Esquema SQL y Políticas de Seguridad (RLS)
1. En el panel izquierdo de Supabase, ve a **SQL Editor**.
2. Haz clic en **"New Query"**.
3. Abre y copia el contenido completo del archivo [`supabase_schema.sql`](./supabase_schema.sql).
4. Pégalo en el editor y presiona **"Run"** (o `Ctrl + Enter` / `Cmd + Enter`).
5. **Resultado**: Se crearán automáticamente las tablas:
   - `profiles` (Perfiles y roles clínicos).
   - `crash_carts` (19 carros y kits de paro).
   - `medication_items` (Inventario de 608 medicamentos/dispositivos).
   - `seal_traces` (Control y trazabilidad de precintos con los 5 motivos).
   - Políticas RLS activadas: nadie sin sesión autenticada puede leer o modificar información.

### Paso 1.3: Copiar las Claves API
1. En Supabase, ve a **Project Settings** (ícono de engranaje) -> **API**.
2. Copia los siguientes valores:
   - **Project URL** (ejemplo: `https://xyzcompany.supabase.co`).
   - **anon / public key** (clave pública para el frontend).

---

## PARTE 2: DESPLIEGUE DEL FRONTEND EN VERCEL

### Paso 2.1: Conectar el Repositorio de GitHub en Vercel
1. Ingresa a [https://vercel.com/dashboard](https://vercel.com/dashboard).
2. Haz clic en **"Add New..."** -> **"Project"**.
3. En la lista de repositorios de GitHub, busca:
   `mpbombillo-stack/Mi_carro_de_paro`
4. Haz clic en **"Import"**.

### Paso 2.2: Configurar el Directorio Raíz del Proyecto
> **MUY IMPORTANTE**: La aplicación de React reside en la carpeta `crashcart-rx`.
1. En la sección **"Root Directory"**, haz clic en **"Edit"**.
2. Selecciona la carpeta **`crashcart-rx`** y haz clic en **"Continue"**.
3. Vercel detectará automáticamente:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Paso 2.3: Configurar las Variables de Entorno en Vercel
1. Despliega la pestaña **"Environment Variables"**.
2. Agrega las dos variables copiadas de Supabase:
   - **Name**: `VITE_SUPABASE_URL` | **Value**: `[Tu Project URL de Supabase]`
   - **Name**: `VITE_SUPABASE_ANON_KEY` | **Value**: `[Tu anon key de Supabase]`
3. Haz clic en **"Deploy"**.

### Paso 2.4: ¡Aplicación en Producción!
- En ~45 segundos Vercel generará tu enlace público seguro (ejemplo: `https://mi-carro-de-paro.vercel.app` con certificado SSL HTTPS automático).

---

## PARTE 3: ACCESO Y SEGURIDAD CLÍNICA EN LA APLICACIÓN

1. Al abrir la app en producción, el usuario se encontrará con la pantalla de **Ingreso Seguro**.
2. Para acceder:
   - Seleccionar el rol: **Químico Farmacéutico** o **Enfermería**.
   - Ingresar con su correo institucional (ejemplo: `farmacovigilanciaccc@gmail.com`).
3. Para parametrizar o cambiar responsables de las actas oficiales, usar el botón **"Personal"** en la barra superior.
