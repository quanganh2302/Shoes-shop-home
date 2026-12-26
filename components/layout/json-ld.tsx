/** Escape "<" để tên/mô tả sản phẩm không đóng được thẻ script. */
const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);

export default JsonLd;
