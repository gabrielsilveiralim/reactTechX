/**
 * Container responsivo das seções.
 * @author Gabriel
 * @example <Container>Conteúdo</Container>
 */
export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full px-4 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}
