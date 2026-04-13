import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div>
        <Link href="/proposed">
          Proposed Media Package
        </Link>
      </div>
      <div>
        <Link href="/alfuttail">
          Al Futtail
        </Link>
      </div>
      <div>
        <Link href="/alfuttaims">
          Al Futtaims Media Package
        </Link>
      </div>


    </div>
  );
}
