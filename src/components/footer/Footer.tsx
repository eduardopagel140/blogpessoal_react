import { FacebookLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

function Footer() {

  const data = new Date().getFullYear()

  return (
    <>
      <div className="flex justify-center bg-slate-50 text-slate-800">
        <div className="container flex flex-col items-center py-4">
          <p className="text-xl font-bold">
            Eduardo Pagel | Blog Pessoal Generation | Copyright: {data}
          </p>
          <p className="text-lg">Acesse nossas redes sociais</p>
          <div className="flex gap-2">
            <LinkedinLogoIcon size={40} weight="bold" />
            <InstagramLogoIcon size={40} weight="bold" />
            <FacebookLogoIcon size={40} weight="bold" />
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
