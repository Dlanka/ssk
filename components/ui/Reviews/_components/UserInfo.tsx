"use client";

import React from "react";
import Avatar from "@/components/ui/Avatar";
import { userInfo, UserInfoVariants } from "./user-info.tv";

interface UserInfoProps extends UserInfoVariants {
  avatar: string;
  name: string;
  date: string;
  size?: string;
  className?: string;
}

const UserInfo = ({ avatar, name, date, size, className }: UserInfoProps) => {
  const styles = userInfo({ size });

  return (
    <div className={styles.container({ className })}>
      <div className={styles.avatar()}>
        <Avatar src={avatar} size={"36"} rounded="full" />
      </div>
      <div className={styles.content()}>
        <span className={styles.name()}>{name}</span>
        <span className={styles.date()}>{date}</span>
      </div>
    </div>
  );
};

export default UserInfo;
