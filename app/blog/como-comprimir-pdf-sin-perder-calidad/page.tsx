import type { Metadata } from 'next'
import Link from 'next/link'
import ArticleWrapper from '@/components/blog/ArticleWrapper'
import AuthorBox from '@/components/blog/AuthorBox'
import HtmlLangSync from '@/components/blog/HtmlLangSync'

const url = 'https://trulyfreetools.com/blog/como-comprimir-pdf-sin-perder-calidad'
const description = "Comprime un PDF gratis y sin subirlo a internet. Qué nivel elegir, qué calidad se pierde de verdad y el límite de Gmail, Outlook, Yahoo e iCloud."

export const metadata: Metadata = {
  title: "Cómo comprimir un PDF sin perder calidad (gratis)",
  description,
  alternates: { canonical: url },
}

const thStyle = { textAlign: 'left' as const, padding: '10px 12px', borderBottom: '2px solid #e5e9eb', color: '#181c1e' }
const tdStyle = { padding: '10px 12px', borderBottom: '1px solid #e5e9eb', verticalAlign: 'top' as const, color: '#2d3748' }

const faqs = [
  {
    q: "¿Puedo comprimir un PDF desde el celular?",
    a: "Sí, la herramienta funciona en el navegador del teléfono. El límite es la memoria del equipo: si el archivo es muy grande o tiene muchas páginas escaneadas, es más seguro hacerlo en una computadora.",
  },
  {
    q: "¿Se pueden comprimir varios PDF a la vez?",
    a: "No. Se comprime un archivo a la vez, sin límite diario. Si quieres enviar uno solo, primero únelos y después comprime el resultado.",
  },
  {
    q: "¿Los enlaces siguen funcionando después de comprimir?",
    a: "Sí, en el modo normal los enlaces, las fuentes y el texto seleccionable se quedan como estaban. Solo se pierden si activas el modo de imagen.",
  },
  {
    q: "¿Puedo comprimir un documento con firma digital?",
    a: "Mejor no. Modificar el archivo puede invalidar una firma hecha con certificado. Comprime primero y firma después.",
  },
]

const articleJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: "Cómo comprimir un PDF sin perder calidad",
  description,
  datePublished: '2026-06-09',
  dateModified: '2026-12-25',
  author: { '@type': 'Person', name: 'George Smith', url: 'https://www.linkedin.com/in/george-smith-832113217/' },
  publisher: { '@type': 'Organization', name: 'Truly Free PDF Tools', url: 'https://trulyfreetools.com' },
  mainEntityOfPage: url,
  inLanguage: 'es',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

export default function Page() {
  return (
    <>
      <HtmlLangSync lang="es" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ArticleWrapper
        category="GUÍA PRÁCTICA"
        categoryColor="#16a34a"
        categoryBg="#f0fdf4"
        lang="ES"
        title="Cómo comprimir un PDF sin perder calidad"
        description="Qué nivel elegir, qué se pierde de verdad y qué hacer si el archivo sigue siendo muy pesado para el correo."
        date="9 de junio de 2026 · Actualizado el 25 de diciembre de 2026"
        readTime="4 min de lectura"
        relatedLinks={[
          { href: "/compress-pdf", label: "Comprimir PDF (herramienta en inglés)" },
          { href: "/blog/herramientas-pdf-gratis", label: "Herramientas PDF gratis" },
          { href: "/blog/pdf-compression-test-results", label: "Prueba de compresión (en inglés)" },
        ]}
      >
        <p>Para que un PDF pese menos y se siga viendo bien, comprímelo en el nivel más suave (<strong>Low</strong>) y revisa el resultado con zoom al 100 %. El texto queda igual de nítido, porque la compresión solo toca las imágenes. Las fotos sí pierden algo de detalle, aunque en ese nivel suele costar notarlo.</p>

        <h2>¿De verdad se puede comprimir sin perder nada?</h2>

        <p>Depende de lo que haya dentro del archivo.</p>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Texto y dibujos vectoriales:</strong> no pierden calidad. Eso sí, casi no ocupan espacio, así que hay poco que reducir.</li>
          <li style={{ marginBottom: 8 }}><strong>Fotos y páginas escaneadas:</strong> son las que más pesan. Para achicarlas hay que quitarles resolución y volver a guardarlas como JPEG, y ese detalle no se recupera.</li>
        </ul>

        <p>Por eso “sin perder calidad” significa, en la práctica, sin una diferencia que te moleste al leer o imprimir. Desconfía de cualquier porcentaje fijo que te prometan antes de ver tu archivo.</p>

        <h2>Cómo comprimir el PDF paso a paso</h2>

        <p>Nuestra herramienta es gratis, no pide cuenta y no pone marca de agua. La pantalla está en inglés, pero son pocos botones.</p>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>Abre <Link href="/compress-pdf">Compress PDF</Link> y elige tu archivo. Se procesa en tu navegador y no se sube a ningún servidor.</li>
          <li style={{ marginBottom: 8 }}>En <strong>Compression Level</strong>, elige el nivel según la tabla de abajo.</li>
          <li style={{ marginBottom: 8 }}>Haz clic en <strong>Compress PDF</strong>.</li>
          <li style={{ marginBottom: 8 }}>Compara los tamaños: <strong>Original</strong> es el de antes y <strong>Compressed</strong> es el nuevo.</li>
          <li style={{ marginBottom: 8 }}>Haz clic en <strong>Download Compressed PDF</strong>. Tu archivo original no cambia.</li>
        </ol>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Nivel</th>
                <th style={thStyle}>Resolución máxima</th>
                <th style={thStyle}>Para qué sirve</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Low (bajo)</td>
                <td style={tdStyle}>150 ppp</td>
                <td style={tdStyle}>Documentos que se van a imprimir, escaneos con letra pequeña</td>
              </tr>
              <tr>
                <td style={tdStyle}>Medium (medio)</td>
                <td style={tdStyle}>120 ppp</td>
                <td style={tdStyle}>Correo y lectura en pantalla</td>
              </tr>
              <tr>
                <td style={tdStyle}>High (alto)</td>
                <td style={tdStyle}>96 ppp</td>
                <td style={tdStyle}>Cuando importa más el peso que la imagen</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>Un detalle que confunde: <strong>High</strong> significa más compresión, no más calidad.</p>

        <h2>Un ejemplo con números</h2>

        <p>El 25 de diciembre de 2026 pasamos 18 documentos públicos por la herramienta. Estos tres muestran la diferencia:</p>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Archivo</th>
                <th style={thStyle}>Original</th>
                <th style={thStyle}>Low</th>
                <th style={thStyle}>Medium</th>
                <th style={thStyle}>High</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Plan Artemis de la NASA, con muchas fotos</td>
                <td style={tdStyle}>36.9 MB</td>
                <td style={tdStyle}>16.1 MB</td>
                <td style={tdStyle}>10.5 MB</td>
                <td style={tdStyle}>7.6 MB</td>
              </tr>
              <tr>
                <td style={tdStyle}>Guía de la FAA, texto con figuras</td>
                <td style={tdStyle}>6.7 MB</td>
                <td style={tdStyle}>4.4 MB</td>
                <td style={tdStyle}>3.3 MB</td>
                <td style={tdStyle}>2.5 MB</td>
              </tr>
              <tr>
                <td style={tdStyle}>Publicación 17 del IRS, casi todo texto</td>
                <td style={tdStyle}>3.1 MB</td>
                <td style={tdStyle}>Sin cambio</td>
                <td style={tdStyle}>Sin cambio</td>
                <td style={tdStyle}>Sin cambio</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>Las fotos bajan mucho y el texto, muy poco. Los 18 archivos, con sus enlaces y el método, están en <Link href="/blog/pdf-compression-test-results">nuestra prueba de compresión</Link> (en inglés).</p>

        <h2>¿Cuánto debe pesar para enviarlo por correo?</h2>

        <div style={{ overflowX: 'auto', marginBottom: 24 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={thStyle}>Correo</th>
                <th style={thStyle}>Límite (revisado en diciembre de 2026)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>Gmail personal</td>
                <td style={tdStyle}><a href="https://support.google.com/mail/answer/6584?hl=es-419&co=GENIE.Platform%3DDesktop" target="_blank" rel="noopener noreferrer">25 MB en total</a>. Si te pasas, Gmail envía un vínculo de Drive</td>
              </tr>
              <tr>
                <td style={tdStyle}>Outlook.com</td>
                <td style={tdStyle}><a href="https://support.microsoft.com/es-es/outlook/sending-limits-in-outlook-com" target="_blank" rel="noopener noreferrer">25 MB</a></td>
              </tr>
              <tr>
                <td style={tdStyle}>Yahoo Mail</td>
                <td style={tdStyle}><a href="https://help.yahoo.com/kb/SLN5673.html?locale=es_US" target="_blank" rel="noopener noreferrer">25 MB entre todos los adjuntos</a></td>
              </tr>
              <tr>
                <td style={tdStyle}>iCloud Mail</td>
                <td style={tdStyle}><a href="https://support.apple.com/es-mx/102198" target="_blank" rel="noopener noreferrer">20 MB por mensaje</a>, o más con Mail Drop</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>El correo de una empresa, escuela u oficina de gobierno puede aceptar menos. Además, el archivo crece al enviarse: Google indica en su documentación para administradores que la codificación <a href="https://knowledge.workspace.google.com/admin/gmail/gmail-receiving-limits-in-google-workspace" target="_blank" rel="noopener noreferrer">agrega cerca de un 37 %</a>. Si no sabes el límite de quien recibe, apunta a menos de 14 MB.</p>

        <h2>Qué revisar antes de enviarlo</h2>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}>La letra más pequeña: notas al pie, sellos y números de folio.</li>
          <li style={{ marginBottom: 8 }}>Las firmas y lo escrito a mano.</li>
          <li style={{ marginBottom: 8 }}>Los códigos QR y de barras. Prueba a escanearlos con el celular.</li>
          <li style={{ marginBottom: 8 }}>La cantidad de páginas.</li>
        </ul>

        <p>Si algo se ve borroso, vuelve al archivo <strong>original</strong> y usa un nivel más suave. No comprimas otra vez la copia comprimida, porque cada pasada quita más detalle.</p>

        <h2>Si el PDF casi no baja de peso</h2>

        <ul style={{ listStyle: 'disc', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Tiene sobre todo texto.</strong> Ya es liviano y no hay mucho que quitar. La herramienta te avisa si no logra reducirlo.</li>
          <li style={{ marginBottom: 8 }}><strong>Ya estaba comprimido.</strong> Busca la versión original o vuelve a exportarlo desde Word, PowerPoint o el programa donde se hizo.</li>
          <li style={{ marginBottom: 8 }}><strong>Usa imágenes que la herramienta omite.</strong> Pasa con las de color CMYK, comunes en archivos de imprenta, y con algunos escaneos en blanco y negro puro.</li>
          <li style={{ marginBottom: 8 }}><strong>Tiene contraseña.</strong> Primero <Link href="/remove-pdf-password">quítala</Link>. Necesitas saberla si el PDF la pide para abrirse.</li>
        </ul>

        <p>Queda un último recurso: la casilla <strong>Maximum compression (image mode)</strong>. Convierte cada página en una imagen. Puede bajar más el peso, pero ya no podrás buscar ni copiar texto, y los enlaces dejan de funcionar. No la uses en un documento que otra persona tenga que llenar o editar.</p>

        <h2>Si todavía no cabe</h2>

        <ol style={{ listStyle: 'decimal', paddingLeft: 24, marginBottom: 18 }}>
          <li style={{ marginBottom: 8 }}><strong>Envía solo las páginas necesarias.</strong> Con <Link href="/split-pdf">Split PDF</Link> puedes sacar rangos como 1-3, 5, 7-9.</li>
          <li style={{ marginBottom: 8 }}><strong>Divídelo en partes</strong> y ponles nombres claros, como “Contrato, parte 1 de 2”.</li>
          <li style={{ marginBottom: 8 }}><strong>Comparte un vínculo</strong> de Drive, OneDrive o Dropbox. Ábrelo solo para la persona que lo necesita, no para cualquiera que tenga el vínculo.</li>
          <li style={{ marginBottom: 8 }}><strong>Escanea de nuevo</strong> en escala de grises y con menos resolución, si tienes el papel.</li>
        </ol>

        <h2>Otra opción si usas Mac</h2>

        <p>La app Vista Previa ya viene en tu Mac y también reduce archivos. Abre el PDF, elige <strong>Archivo &gt; Exportar</strong> y, en <strong>Filtro Quartz</strong>, selecciona <strong>Reducción del tamaño de archivo</strong>. Apple advierte en <a href="https://support.apple.com/es-mx/guide/preview/prvw1509/mac" target="_blank" rel="noopener noreferrer">su guía</a> que la calidad puede bajar. Guarda la copia con otro nombre para no reemplazar el original.</p>

        <h2>Preguntas frecuentes</h2>
        {faqs.map(({ q, a }) => (
          <div key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </div>
        ))}

        <AuthorBox />
      </ArticleWrapper>
    </>
  )
}
