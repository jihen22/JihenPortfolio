"use client"

import * as React from "react"
import { GithubLogo } from "@phosphor-icons/react"
import Link from "next/link"

export function GithubRepo() {
  return (
    <Link
      href="https://github.com/jihen22"
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="group flex flex-row  justify-start items-center text-md font-medium transition hover:text-primary dark:text-zinc-200 dark:hover:text-primary"
    >
      <GithubLogo size={18} weight="duotone" />
      <span className="sr-only">Github Repo</span>
    </Link>
  )
}
