export const CustomFooter = () => {
  const date = new Date().getFullYear();
  return (
    <footer>
      @ApiExplorer Copyright {date} Todos los derechos reservados.
    </footer>
  )
}