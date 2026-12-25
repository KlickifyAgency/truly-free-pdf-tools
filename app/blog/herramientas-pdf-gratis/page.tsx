import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import ArticleWrapper from "../../../components/blog/ArticleWrapper";
import AuthorBox from "@/components/blog/AuthorBox";
import HtmlLangSync from "@/components/blog/HtmlLangSync";

export const metadata: Metadata = {
  title: "Herramientas PDF gratis en 2026: límites reales",
  description: "Compara PDF24, Smallpdf, iLovePDF, Sejda, Adobe, Vista Previa y la nuestra: qué dan gratis, qué límites tienen y qué pasa con tu archivo.",
  alternates: { canonical: "https://trulyfreetools.com/blog/herramientas-pdf-gratis" },
};

const th: CSSProperties = { textAlign: "left", verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#181c1e", fontWeight: 700 };
const td: CSSProperties = { verticalAlign: "top", padding: "10px 12px", borderBottom: "1px solid #e5e9eb", color: "#2d3748" };

const faqs = [
  { q: "¿Qué herramientas están en español?", a: "PDF24, Sejda, iLovePDF, Adobe y Smallpdf tienen versión en español. Las nuestras están en inglés por ahora, aunque este artículo esté en español. Los botones principales son Compress (comprimir), Merge (unir), Split (dividir) y Download (descargar)." },
  { q: "¿Estas páginas ponen marca de agua?", a: "La nuestra no. Smallpdf también dice que no la pone, ni siquiera en el plan gratis. De las demás no encontramos una afirmación general en las páginas que leímos, así que abre el resultado antes de enviarlo." },
  { q: "¿Puedo usarlas desde el celular?", a: "Sí. PDF24 dice que sus herramientas web funcionan en cualquier dispositivo con internet, y las nuestras también abren en el navegador del celular. Para archivos largos o pesados es más seguro usar una computadora." },
  { q: "¿Hay que registrarse?", a: "En PDF24, Sejda y la nuestra no hace falta. Adobe te pide iniciar sesión en algunas funciones, por ejemplo para guardar un PDF dividido." },
];

export default function HerramientasPdfGratisPage() {
  const articleSchema = {
    "@context": "https://schema.org", "@type": "Article",
    headline: "Herramientas PDF gratis en 2026: cuál usar para cada tarea",
    description: "Compara PDF24, Smallpdf, iLovePDF, Sejda, Adobe, Vista Previa y la nuestra: qué dan gratis, qué límites tienen y qué pasa con tu archivo.",
    inLanguage: "es",
    datePublished: "2026-06-09", dateModified: "2026-12-25",
    author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
    publisher: { "@type": "Organization", name: "Truly Free PDF Tools", url: "https://trulyfreetools.com" },
    mainEntityOfPage: "https://trulyfreetools.com/blog/herramientas-pdf-gratis",
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  const speakableSchema = {
    "@context": "https://schema.org", "@type": "WebPage",
    "@id": "https://trulyfreetools.com/blog/herramientas-pdf-gratis#webpage",
    url: "https://trulyfreetools.com/blog/herramientas-pdf-gratis",
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["#faq"] },
  };

  return (
    <>
      <HtmlLangSync lang="es" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />
      <ArticleWrapper
        category="COMPARATIVA" categoryColor="#7c3aed" categoryBg="#f5f3ff" lang="ES"
        title="Herramientas PDF gratis en 2026: cuál usar para cada tarea"
        description="Qué puedes hacer gratis con cada una, dónde están los límites y cuáles no suben tu archivo a internet."
        date="9 de junio de 2026 · Actualizado el 25 de diciembre de 2026" readTime="5 min de lectura"
        relatedLinks={[
          { href: "/blog/como-comprimir-pdf-sin-perder-calidad", label: "Comprimir PDF sin perder calidad" },
          { href: "/blog/best-free-pdf-tools-2026", label: "Comparativa en inglés" },
          { href: "/blog/how-to-merge-pdf-free", label: "Cómo unir PDF (en inglés)" },
        ]}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#5a6778", letterSpacing: "-0.01em" }}>, fundador de Klickify Agency</span></div></div>

        <p>Si buscas una sola herramienta gratis para casi todo, empieza por PDF24: está en español y dice no tener límites. Si tu archivo es privado y solo quieres comprimirlo, unirlo o dividirlo, usa las nuestras, que no lo suben a ningún servidor. Si tienes una Mac, prueba primero Vista Previa, que ya viene instalada.</p>
        <p><strong>Aviso:</strong> nosotros hacemos una de las opciones de esta lista. Por eso los límites y precios salen de las páginas oficiales de cada empresa, consultadas en diciembre de 2026, y te decimos cuándo no te conviene la nuestra.</p>

        <h2>Elige según lo que necesitas hacer</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Tarea</th>
                <th scope="col" style={th}>Prueba primero</th>
                <th scope="col" style={th}>Ten en cuenta</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={th}>Bajar el peso de un PDF</th>
                <td style={td}><a href="/compress-pdf">Nuestro compresor</a> o <a href="https://tools.pdf24.org/es/" target="_blank" rel="noopener noreferrer">PDF24</a></td>
                <td style={td}>El nuestro trabaja con un archivo a la vez</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Unir varios PDF</th>
                <td style={td}><a href="/merge-pdf">Nuestra herramienta para unir</a> o PDF24</td>
                <td style={td}>La nuestra no conserva los marcadores (el índice lateral)</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Separar páginas</th>
                <td style={td}><a href="/split-pdf">Nuestro divisor</a> o PDF24</td>
                <td style={td}>Puedes sacar cada página o rangos como 1-3, 5</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Pasar a Word con tablas e imágenes</th>
                <td style={td}>PDF24, iLovePDF o Adobe</td>
                <td style={td}>La nuestra solo extrae el texto</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Copiar el texto de un documento escaneado</th>
                <td style={td}>PDF24</td>
                <td style={td}>Necesitas OCR, y nosotros no lo tenemos</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Corregir texto dentro del PDF</th>
                <td style={td}><a href="https://www.sejda.com/es/pdf-editor" target="_blank" rel="noopener noreferrer">Sejda</a></td>
                <td style={td}>Gratis hasta 3 tareas por hora</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Firmar</th>
                <td style={td}>PDF24, o Vista Previa en Mac</td>
                <td style={td}>Nosotros no ofrecemos firma</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Quitar una contraseña que conoces</th>
                <td style={td}><a href="/remove-pdf-password">Nuestra herramienta</a> o PDF24</td>
                <td style={td}>Tienes que saber la clave. No sirve para recuperar una olvidada</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Qué te dan gratis y qué pasa con tu archivo</h2>
        <div style={{ overflowX: "auto", marginBottom: 24 }}>
          <table style={{ width: "100%", minWidth: 580, borderCollapse: "collapse", fontSize: 14, lineHeight: 1.5 }}>
            <thead>
              <tr>
                <th scope="col" style={th}>Herramienta</th>
                <th scope="col" style={th}>Límite del plan gratis</th>
                <th scope="col" style={th}>Tu archivo</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" style={th}><a href="https://tools.pdf24.org/es/" target="_blank" rel="noopener noreferrer">PDF24</a></th>
                <td style={td}>Sin límites artificiales, con publicidad</td>
                <td style={td}>Va a sus servidores y se borra en una hora</td>
              </tr>
              <tr>
                <th scope="row" style={th}>Truly Free PDF Tools (la nuestra)</th>
                <td style={td}>Sin límite diario, sin cuenta y sin marca de agua</td>
                <td style={td}>No se sube: se procesa en tu navegador</td>
              </tr>
              <tr>
                <th scope="row" style={th}><a href="https://www.sejda.com/es/compress-pdf" target="_blank" rel="noopener noreferrer">Sejda</a></th>
                <td style={td}>3 tareas por hora. Comprimir: 200 páginas o 100 MB. <a href="https://www.sejda.com/es/merge-pdf" target="_blank" rel="noopener noreferrer">Unir</a>: 50 páginas o 50 MB</td>
                <td style={td}>Se elimina después de 2 horas</td>
              </tr>
              <tr>
                <th scope="row" style={th}><a href="https://www.ilovepdf.com/pricing" target="_blank" rel="noopener noreferrer">iLovePDF</a></th>
                <td style={td}>Uso limitado. Comprimir: 2 archivos y 200 MB. Unir: 25 archivos y 100 MB. PDF a Word: 15 MB</td>
                <td style={td}>Se elimina en <a href="https://www.ilovepdf.com/help/security" target="_blank" rel="noopener noreferrer">un máximo de 2 horas</a></td>
              </tr>
              <tr>
                <th scope="row" style={th}><a href="https://www.adobe.com/es/acrobat/online/compress-pdf.html" target="_blank" rel="noopener noreferrer">Adobe Acrobat en línea</a></th>
                <td style={td}>Uso limitado, con archivos de hasta 2 GB</td>
                <td style={td}>Se borra si no inicias sesión para guardarlo</td>
              </tr>
              <tr>
                <th scope="row" style={th}><a href="https://smallpdf.com/support" target="_blank" rel="noopener noreferrer">Smallpdf</a></th>
                <td style={td}>Hasta 2 conversiones al día</td>
                <td style={td}>Se borra una hora después en la mayoría de sus herramientas</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Alternativas a Smallpdf si ya llegaste al límite</h2>
        <p>La página de ayuda de Smallpdf en inglés habla de <a href="https://smallpdf.com/support" target="_blank" rel="noopener noreferrer">hasta 2 conversiones por día</a> para quien no paga. Otras páginas suyas dicen <a href="https://smallpdf.com/blog/xlsx-to-pdf" target="_blank" rel="noopener noreferrer">una sola tarea al día</a>. Cuando te bloquea, tienes tres salidas:</p>
        <ol style={{ listStyle: "decimal", paddingLeft: 24, marginBottom: 18 }}>
          <li><strong>Terminar en otra herramienta.</strong> PDF24 y la nuestra no cuentan tareas. Descarga lo que Smallpdf ya te procesó y sigue desde ahí.</li>
          <li><strong>Esperar.</strong> Smallpdf dice que puedes volver a usarlo gratis <a href="https://smallpdf.com/blog/how-to-separate-pdf-pages" target="_blank" rel="noopener noreferrer">después de 24 horas</a>.</li>
          <li><strong>Pagar.</strong> El plan Pro aparecía entre <a href="https://smallpdf.com/pricing" target="_blank" rel="noopener noreferrer">108 y 120 dólares al año</a> cuando lo consultamos. El precio puede cambiar según tu país. Vale la pena si usas OCR o edición casi todas las semanas.</li>
        </ol>
        <p>¿Pagas Pro y aun así ves el aviso? Lo más probable, según la propia empresa, es que hayas entrado con <a href="https://smallpdf.com/support" target="_blank" rel="noopener noreferrer">otra cuenta</a>. Revisa la sección del plan en tu perfil. Tenemos los pasos completos <a href="/blog/why-smallpdf-limits-free-users">en este artículo en inglés</a>.</p>

        <h2>Lo bueno y lo malo de cada opción</h2>
        <h3>PDF24</h3>
        <p>Es la más completa sin pagar: firma, convierte, reconoce texto y te deja agregar texto o imágenes a una página. Se mantiene <a href="https://tools.pdf24.org/es/faq" target="_blank" rel="noopener noreferrer">con publicidad</a> y también es gratis para empresas. Si no quieres subir nada, instala PDF24 Creator, que funciona sin conexión. Solo existe para Windows. En Mac, Linux o celular tienes que usar la versión web.</p>
        <h3>Truly Free PDF Tools</h3>
        <p>Son cinco herramientas y nada más. Su ventaja es la privacidad: el archivo no sale de tu equipo. Tiene tres desventajas claras. Los botones están en inglés, no hay OCR ni editor, y un archivo muy pesado puede fallar en un celular con poca memoria. Para ese caso, usa una computadora.</p>
        <h3>Vista Previa en Mac</h3>
        <p>Sirve para <a href="https://support.apple.com/es-mx/guide/preview/combine-pdfs-prvw43696/mac" target="_blank" rel="noopener noreferrer">combinar PDF</a>, reordenar páginas, firmar y <a href="https://support.apple.com/es-mx/guide/preview/prvw1509/mac" target="_blank" rel="noopener noreferrer">reducir el tamaño</a>. Haz una copia antes de empezar, porque los cambios se guardan solos en el original.</p>
        <h3>Sejda, iLovePDF y Adobe</h3>
        <p>Las tres funcionan bien para un trabajo puntual. Sejda destaca porque cambia el texto que ya está en el PDF. iLovePDF permite unir hasta 25 archivos de una vez. Adobe acepta los archivos más grandes. Si necesitas más, Sejda vende un <a href="https://www.sejda.com/upgrade" target="_blank" rel="noopener noreferrer">pase de 7 días por 5 dólares</a> que no se renueva, e iLovePDF Premium cuesta <a href="https://www.ilovepdf.com/pricing" target="_blank" rel="noopener noreferrer">60 dólares al año</a>.</p>

        <h2>Antes de subir un documento delicado</h2>
        <p>Una identificación, un contrato o un examen médico no se tratan igual que un folleto. Hazte dos preguntas:</p>
        <ul style={{ listStyle: "disc", paddingLeft: 24, marginBottom: 18 }}>
          <li><strong>¿Puedo compartirlo con un tercero?</strong> Si el documento es de un cliente o de tu empresa, quizá no te toca decidirlo a ti.</li>
          <li><strong>¿Necesito subirlo?</strong> Para comprimir, unir o dividir, no. Lo puedes hacer en tu equipo con Vista Previa, PDF24 Creator o nuestras herramientas.</li>
        </ul>
        <p>Si vas a comprimir para enviarlo por correo, mira también <a href="/blog/como-comprimir-pdf-sin-perder-calidad">cómo comprimir un PDF sin perder calidad</a>. Ahí explicamos qué nivel elegir.</p>

        <h2 id="faq">Preguntas frecuentes</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <AuthorBox />
      </ArticleWrapper>
    </>
  );
}
