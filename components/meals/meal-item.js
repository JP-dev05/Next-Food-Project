"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import classes from "./meal-item.module.css";
import infoClasses from "./info-modal.module.css";
import DeleteModal from "./info-modal";
import { useState } from "react";
import InfoModal from "./info-modal";
import { deleteMealAction } from "@/lib/actions";

export default function MealItem({
  title,
  slug,
  image,
  summary,
  creator,
  user_id,
}) {
  const { data: session, status } = useSession();

  const [isDeleting, setIsDeleting] = useState(false);

  const isOwner = session?.user?.id === user_id;

  function startDeleteHandler() {
    setIsDeleting(true);
  }

  function stopDeleteHandler() {
    setIsDeleting(false);
  }

  return (
    <>
      <InfoModal isOpen={isDeleting}>
        <h2>Are you sure?</h2>
        <p>
          This will permanently delete <strong>{title}</strong>. This action
          cannot be undone.
        </p>
        <div className={infoClasses.modalActions}>
          <button onClick={stopDeleteHandler} className={infoClasses.cancelBtn}>
            No, Keep it
          </button>
          <form action={deleteMealAction}>
            <input type="hidden" name="slug" value={slug} />
            <button type="submit" className={infoClasses.confirmBtn}>
              Yes, Delete
            </button>
          </form>
        </div>
      </InfoModal>
      <article className={classes.meal}>
        <header>
          <div className={classes.image}>
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          <div className={classes.headerText}>
            <h2>{title}</h2>
            <p>by {creator}</p>
          </div>
        </header>
        <div className={classes.content}>
          <p className={classes.summary}>{summary}</p>

          {session ? (
            <div className={classes.actions}>
              <Link href={`/meals/${slug}`}>View Details</Link>
              {isOwner && (
                <>
                  <Link
                    href={`/meals/edit/${slug}`}
                    className={classes.editBtn}
                  >
                    Edit
                  </Link>
                  <form>
                    <input type="hidden" name="slug" value={slug} />
                    <button
                      onClick={startDeleteHandler}
                      type="button"
                      className={classes.deleteBtn}
                    >
                      Delete
                    </button>
                  </form>
                </>
              )}
            </div>
          ) : (
            <div className={classes.notActions}></div>
          )}
        </div>
      </article>
    </>
  );
}
