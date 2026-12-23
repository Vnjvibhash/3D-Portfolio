'use client';

import React from 'react';
import { FileArchive, RotateCcw, Trash2 } from 'lucide-react';
import { useOS } from '@/context/OSContext';
import shared from './AppsShared.module.css';
import styles from './TrashApp.module.css';

export function TrashApp() {
  const { trashItems, emptyTrash, restoreTrash } = useOS();

  return (
    <div className={styles.trashRoot}>
      <div className={shared.toolbar}>
        <div className={shared.toolbarGroup}>
          <Trash2 size={15} />
          <strong>Trash ({trashItems.length})</strong>
        </div>

        <div className={shared.toolbarGroup}>
          {trashItems.length === 0 ? (
            <button type="button" className="liquid-btn" onClick={restoreTrash}>
              <RotateCcw size={13} />
              <span>Restore Demo Items</span>
            </button>
          ) : (
            <button
              type="button"
              className="liquid-btn liquid-btn-primary"
              onClick={emptyTrash}
            >
              <Trash2 size={13} />
              <span>Empty Trash</span>
            </button>
          )}
        </div>
      </div>

      <div className={`${shared.scrollBody} mac-scroll`}>
        {trashItems.length === 0 ? (
          <div className={styles.emptyBox}>
            <Trash2 size={36} opacity={0.4} />
            <p>Trash is completely empty.</p>
          </div>
        ) : (
          <div className={styles.itemsList}>
            {trashItems.map((item) => (
              <div key={item.id} className={`${styles.itemCard} liquid-card`}>
                <div className={styles.iconBox}>
                  <FileArchive size={20} />
                </div>
                <div className={styles.meta}>
                  <strong>{item.name}</strong>
                  <p>{item.note}</p>
                </div>
                <div className={styles.rightCol}>
                  <span>{item.size}</span>
                  <small>{item.deletedAt}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
